Say which version a station should run while new releases go to only a part of the stations.

A release once went to all 180 stations of a metro in one night, and every machine printed blank tickets. Now a new version goes to a few stations first.

**Write `version_for(station, releases)`.** `station` is a dict:

- `name`; `runs`, the version it runs now; `model`, a number that tells how new its machines are;
- `lane`: `"early"` (wants to be first), `"careful"` (wants to be last) or `"normal"`.

`releases` is in any order. Each has `version`, `percent` (0 to 100), `needs_model` and `state`: `"open"`, `"paused"` or `"withdrawn"`.

The first rule that fits decides if the station **may run** a release:

1. The release is withdrawn, or `model` is below `needs_model`: no.
2. The station runs this very version now: yes.
3. The release is paused: no.
4. `percent` is 100: yes. `percent` is 0: no.
5. The lane is `"early"`: yes. The lane is `"careful"`: no.
6. A normal station: yes if `bucket(version, name)` is **less than** `percent`.

`bucket` is given. It turns version and name into a fixed number from 0 to 99, so a station that is in at 10 percent is still in at 25, and other stations are first in the next release.

**Return the newest version that the station may run**, compared number by number, or `None` if there is none.
