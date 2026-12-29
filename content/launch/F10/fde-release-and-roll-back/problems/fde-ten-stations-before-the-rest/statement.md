A release once went to all 180 stations of the metro in one night, and every machine printed blank tickets in the morning. Since then a new version goes to a few stations first, and to more when it does well. Every night each station asks your release board: "Which version should I run?"

**Write `version_for(station, releases)`.** `station` is a dict:

- `name`; `runs`, the version it runs now; `model`, a number that tells how new its machines are;
- `lane`: `"early"` (has asked to be first), `"careful"` (wants to be last) or `"normal"`.

`releases` is the board, in any order. Each release has `version`, `percent` (0 to 100), `needs_model` and `state`: `"open"`, `"paused"` or `"withdrawn"`.

The station **may run** a release by these rules, the first that fits decides:

1. The release is withdrawn, or `model` is below `needs_model`: no.
2. The station runs this very version now: yes.
3. The release is paused: no.
4. `percent` is 100: yes. `percent` is 0: no.
5. The lane is `"early"`: yes. The lane is `"careful"`: no.
6. A normal station: yes if `bucket(version, name)` is **less than** `percent`.

`bucket` is given. It turns the version and the station's name into a fixed number from 0 to 99, so a station that is in at 10 percent is still in at 25, and other stations are first in the next release.

Return the **newest** version that the station may run, compared number by number, or `None` if there is none.
