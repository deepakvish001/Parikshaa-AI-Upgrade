A bus stop has a board that shows how many buses are waiting on each route. All of it lives in one **store**, and the state is changed only by sending an action through a **reducer**: a function `(state, action)` that returns the next state and never changes the old one.

**Write `combineReducers(reducers)` and `createStore(reducer)`.**

`combineReducers` takes an object `{ route: sliceReducer, ... }` and returns one reducer. Its state is an object with the same keys, in the same order. Each slice reducer gets only its own value (`undefined` at the start). If **no** slice changed (`===`), it returns **the very same object** it got.

`createStore(reducer)` returns an object with:
- `getState()`: the current state.
- `dispatch(action)`: finds the next state with the reducer. If it is a different value (`!==`), the store keeps it and calls the listeners, in the order they subscribed, with no arguments.
- `subscribe(listener)`: adds a listener and returns a function that removes it. Calling that function again does nothing.

During one round of calls, a listener that was removed is **not** called any more, and a listener added in this round waits for the next change.

When the store is made, it sends `{ type: "@@init" }` once, so the slices set their starting values. The slice reducers and the listeners are written for you.
