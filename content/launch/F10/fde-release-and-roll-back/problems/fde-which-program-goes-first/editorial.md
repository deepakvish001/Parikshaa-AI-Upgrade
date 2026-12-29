## Problem

**Put the programs of a release into waves so that each finds what it needs already running.**

```text
Input
1
{"release": {"screens": {"version": "3.4.0", "needs": {"fares": "3.2.0"}}, "fares": {"version": "3.2.0", "needs": {"clock": "1.4.0"}}, "voice": {"version": "2.0.1", "needs": {}}, "clock": {"version": "1.4.0", "needs": {}}}, "installed": {"screens": "3.3.0", "fares": "3.1.0", "clock": "1.3.0", "voice": "2.0.0"}}

Output
{"waves": [["clock", "voice"], ["fares"], ["screens"]]}
```

The clock is needed by the fare server, and the fare server by the screens. So there are three waves, and `voice` joins the first.

## Understand The Problem

- What runs today counts first, the bundle second.
- A missing need cannot be mended by any order, so it is told first.
- On a circle and behind a circle are different things for the person who must mend it.

> **Note:** A circle is mended by a version in between that can work with both the old and the new partner.

## Coming Up With The Solution

### Example 1: passes, gates and cards

Gates need passes `2.0.0`; passes need cards `1.2.0`; cards `1.3.0` runs already. Passes wait for nobody, gates wait for passes. The bundle brings no new cards. Waves: `["passes"]`, then `["gates"]`.

**Why this example?** It shows a need that costs no wait.

### Brute force

Fill a table of who waits for whom and extend it over every middle man. For 40 programs that is 64,000 steps a case.

### Optimal

Sort every need into met, wait or missing. If nothing is missing, take out all programs whose waits are done: that is a wave. Repeat. If a round finds nobody, walk from each left program along its waits and keep those that come back to themselves.

## Writing The Solution

Read the input, call `plan_night`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · e) in the worst case, O(p + e) without a circle, for e needs and the extra space is O(p + e).

Common mistake: Reporting everyone who is left as the circle. The engineer then searches for a fault in programs that have none.

**Compare each need with what runs today before you make anybody wait.**
