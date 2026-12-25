## Problem

**How can your own bind fix `this` for every call and still let `new` win?**

```text
Input              Output
2 4                asha 2 box+pen
asha ravi          asha 3 box
bind 0 0 1 box     new 2 2 box+bag courier
method 1 1 1 pen
plain 1 0
new 1 1 bag
```

The bound function carries asha and `box`. Ravi's method call cannot change that. `new` ignores asha, keeps `box`, and builds a fresh courier.

## Understand The Problem

- The four ways are plain call, method call, `call` and `new`.
- Binding again adds items but never changes the courier.
- A returned object from `Delivery` must come out of `new`.

> **Note:** an arrow function has no `this` of its own and cannot be used with `new`.

## Coming Up With The Solution

### Example 1: binding a bound function

Bind `Delivery` to `tara` with `jam`, then bind that result to `om` with `tea`. A plain call with no items reaches the inner function, which applies `tara`, so tara carries `jam` and `tea`. With `new`, both layers construct, and a fresh object gets the two items.

**Why this example?** om never appears, and the order of items follows the order of binding.

### Brute force

Return `function () { return fn.apply(ctx, ...) }`. All ordinary calls pass, but under `new` the bound courier gets the parcels and the fresh object stays empty.

### Optimal

Return a normal function and collect `preset` plus `later`. If `new.target` is set, return `new fn(...args)`, which gives the right prototype, the right return rule, and works through any number of layers. Otherwise return `fn.apply(ctx, args)`.

## Writing The Solution

Read the input, call `hardBind`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * p) and the extra space is O(p).

Common mistake: writing `this || ctx`, so whoever calls the method takes the parcel.

**`new` is the only thing stronger than a binding.**
