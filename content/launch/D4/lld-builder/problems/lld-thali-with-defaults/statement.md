**Write the class `ThaliBuilder`**, which takes the wishes of a guest one by one, fills in everything the guest did not say, and makes the `Thali`.

The class `Thali` is given. Its constructor wants six values: `Thali(sabzi, rotis, rice, spice, curd, extras)`.

`ThaliBuilder(sabzi)` needs only the sabzi. Each of these methods stores a wish and returns the same builder:

- `rotis(count)`: how many rotis, `0` is a real wish
- `rice(kind)`: a kind of rice, or `none`
- `spice(level)`: from `1` to `5`
- `curd(wanted)`: true or false
- `extra(name)`: adds one extra; the same one may come twice

If a method is called again, the last wish counts, but `extra` always adds. The wishes come in any order.

`build()` returns a new `Thali`. For what the guest **never said**, it uses these defaults:

- rice is `none`, spice is `2`, and there are no extras
- rotis are `4` without rice and `2` with rice
- curd is true from spice `4` on, otherwise false

`build()` may be called many times, with more wishes in between. **The defaults are decided new in every `build()`**; what the guest said stays as it is.
