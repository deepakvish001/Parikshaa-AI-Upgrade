**Write the classes `Fastest`, `Cheapest`, `FewestChanges` and `Planner`**, so that a trip planner can choose among its routes in any way.

Two things are given. A `Route` has the fields `name`, `minutes`, `rupees` and `changes` (how often you change the bus). The interface `RouteChoice` has one method, `pick(routes)`: it gets a list with at least one route, in the order of adding, and returns the chosen `Route`.

- `Fastest()`, `Cheapest()` and `FewestChanges()` pick the route with the least `minutes`, `rupees` or `changes`. On a tie the one added first is picked.
- `Planner(choice)` starts without routes and has four methods:
  - `addRoute(route)` returns `true`. When a route with this name is already there, it changes nothing and returns `false`.
  - `closeRoute(name)` removes the route and returns `true`, or returns `false` when there is no such route.
  - `setChoice(choice)` puts another choice in place of the old one.
  - `best()` returns the name of the route that the choice picks from the routes of this moment, or `none` when there are no routes.

The program has a choice of its own, `Within`. Like any choice, **it may change the list that it is given**. The routes of your planner must stay as they are.

In Python the methods are `add_route`, `close_route` and `set_choice`.
