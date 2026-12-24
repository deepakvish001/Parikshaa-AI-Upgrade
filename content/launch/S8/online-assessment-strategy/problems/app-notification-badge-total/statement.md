A phone has `k` apps, numbered `1` to `k`. One badge on the home screen shows how many unread notifications there are. At the start there are none and no app is muted.

Three things can happen:

- `P a`: app `a` gets 1 new notification, even when it is muted.
- `R a`: you open app `a`, so all its notifications become read.
- `M a`: you flip the mute switch of app `a` (off to on, or on to off).

The badge counts the unread notifications of apps that are **not muted**. A muted app keeps its unread ones, and they count again when you unmute it.

**After each event, find the number on the badge.** Write the function `badgeTotals(k, kind, app)` (in Python and C: `badge_totals`) that returns these numbers.
