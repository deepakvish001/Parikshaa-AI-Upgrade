Design a list of open apps in order of last use, closing the oldest when there are too many.

At most `limit` apps can be open, ordered by when each was last looked at.

- `openApp(app)`: the app is looked at, so it becomes the most recent one. If it was not open and there are now more than `limit` open apps, close the one looked at **longest ago**. Return the number of the closed app, or `-1` if none was closed.
- `closeApp(app)`: the app is swiped away. Return `1` if it was open, otherwise `0`. Other apps keep their order.
- `previousApp()`: return the **second most recent** open app, or `-1` if fewer than two apps are open. The order does not change.

**Write the class `OpenApps`** with the constructor `OpenApps(limit)` and these three methods, each in O(1) average time. In Python and C the names are `open_app`, `close_app` and `previous_app` (C also: `apps_new`).
