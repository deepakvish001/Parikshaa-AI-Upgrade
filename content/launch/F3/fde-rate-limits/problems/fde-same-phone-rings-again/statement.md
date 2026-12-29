During a flood three offices ring the villages through one voice call service: the dam, the district and the block. A farmer near the river complains: "My phone rang five times in ten minutes. After the third call I stopped picking up." The offices agree on a rule: **one phone gets at most `most` calls in any `span` seconds in a row**, whoever makes them. All offices ask one gate before they call.

**Write the class `CallGate(most, span)`** with two methods:

- `ask(phone, now)`: may this phone be called at second `now`? If yes, the call is made at once: note it and return `0`. If no, return the number of seconds until the gate would say yes if nothing else happened. A refused ask is not a call and is not noted.
- `dropped(phone, at)`: the network reports that the call made to this phone at second `at` never rang. Forget that call, so that it does not count any more. If several calls to this phone were made at second `at`, forget one of them. If there is none, do nothing.

A call made at second `x` counts in the seconds `x` to `x + span - 1`. At second `x + span` it does not count any more.
