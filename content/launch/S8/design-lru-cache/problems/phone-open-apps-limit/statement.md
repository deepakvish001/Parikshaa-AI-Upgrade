Ravi's old phone can keep at most `limit` apps open. The apps stand in order of when Ravi last looked at them.

- `openApp(app)`: Ravi looks at the app, so it becomes the most recent one. If it was not open and the phone now has more than `limit` open apps, the phone closes the one looked at **longest ago**. Return the number of the closed app, or `-1` if none was closed.
- `closeApp(app)`: Ravi swipes the app away. Return `1` if it was open, otherwise `0`. The order of the other apps stays.
- `previousApp()`: return the **second most recent** open app (the one the switch button would show), or `-1` if fewer than two apps are open. It does not change the order.

**Write the class `OpenApps`** with the constructor `OpenApps(limit)` and these three methods, each in O(1) average time. In Python and C the names are `open_app`, `close_app` and `previous_app` (C also: `apps_new`).
