## The idea

Two systems grew up apart, so the same place has two names. What joins them is neither system: it is **the map**, a list that a person keeps by hand. And lists kept by hand are never complete. A good adapter therefore does two things: it translates, and it says aloud what it could not translate.

## Step by step

**1. Look from both sides.** For one cinema we go from our code to outlets. For the whole day we go from an outlet to our code. The first direction can give several results, so it is a `filter`, not a `find`:

```js
const outletsOf = (cinema) => idMap.filter((row) => row.cinema === cinema).map((row) => row.outlet);
```

`find` works for every cinema with one counter. It shows Indore too little, and since the figure looks reasonable, nobody asks.

**2. Three different "nothing".** No such cinema is a wrong address, `404`. A cinema without a line in the map is a job left undone, `409` with a sentence that says which. A joined cinema that sold nothing is a true `0`. If all three were `0`, Mrs Pathak would phone Ujjain about lazy staff.

**3. Do not lose the rest.** After grouping, ask what is left over. Outlet `0502` took 420 rupees, and no line says where it stands. In `unknownOutlets` it is a question for tomorrow's call; silently dropped it is a difference in the month's accounts.

**4. Leave numbers alone that are names.** Nobody adds up outlet numbers. With `Number("0417")` two outlets become one, and the sales of a shop in another city land in Indore.

## Common mistakes

- `idMap.find(...)` for a map where a cinema stands twice.
- Building an object `{cinema: outlet}`: the second outlet writes over the first.
- Answering `404` for a cinema that exists but is not joined.

## The whole solution

[[code-tabs]]
