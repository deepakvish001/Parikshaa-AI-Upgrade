**Write the classes `Field` and `Form`**, so that one field can switch another on and off although no field knows any other.

Two interfaces are given: `Mediator` with `changed(name)`, and `Rule` with `allows(value)`.

`Field(name, mediator)` starts switched on, with the empty value `""`:

- `name()`, `value()` and `enabled()` tell what it holds.
- `setValue(value)` returns `false` and changes nothing when the field is off. Otherwise it keeps the value and returns `true`.
- `setEnabled(on)`: a field that is switched **off** also loses its value. Switching on changes no value.
- When, and only when, its value has really become another one, the field calls `changed` of its mediator with its own name, **after** its new state is complete.

`Form()` is a `Mediator` and makes its own fields:

- `addField(name)` returns `false` when the name is taken.
- `field(name)` returns the `Field` of a name that was added.
- `addRule(target, source, rule)`: from now on `target` is on only while `rule` allows the value of `source`. A field may have many rules; **all** must allow. The rule counts at once. Returns `false`, and adds nothing, when a name is unknown or `source` was not added before `target`.

A switched-off field may be the source of others, so one change can travel on. A field without rules stays on.

The rule classes belong to the program, and it has a mediator of its own. In Python the methods are `set_value`, `set_enabled`, `add_field` and `add_rule`.
