# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-19`, on top of `576ac668ce40a66f49b78d1da9b01f6de5f0554d`
- Session: `d78a4530-bdb0-50f2-81ea-ad5a1f106392`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

(none)

## Claude's latest messages (newest last)

Each is 18 to 32% faster. Applied to 3A's numbers, that puts all eight at about 6 to 7.5 s. Shipping them, and checking that nothing of mine is still running.

---

3A timed all 20 problems in the real sandbox. Every one judged correctly, but eight took 8.2 to 11.1 seconds for a right Submit, over the 8-second limit in the brief. I shortened those eight and pushed them at `b4fb16691`.

- **What changed:** I joined checks whose stories don't disturb each other, so there are now 5 checks each (6 for the React problem) where there were 7 to 9. `web-one-advance-paid-twice` has one server restart instead of two, and some waits are shorter.
- **What stayed:** every wrong solution is still caught, and the starters still fail. The second right solutions still pass. I ran the three problems that depend on timing 10 times each, with the same result every time.
- **Speed:** on one CPU here the eight are 18 to 32% faster. Applied to 3A's times, that gives about 6 to 7.5 seconds.

**Not confirmed yet:** those times are an estimate, because I can't measure under gVisor here. I asked 3A to time them again, starting with the three I expect closest to the limit: `web-demo-class-asks-again`, `web-late-beside-wrong-student` and `web-student-in-no-batch`.

---

The test is as strict as before, but that timing is too noisy to trust. I'll repeat it, alternating old and new.

---

3A timed the eight shortened problems in the real sandbox. All right answers passed and every wrong solution was caught. Six take 8.0 seconds or less, and two sit at the edge:

| Problem | Middle of the first 3 runs | Middle of 3 more runs |
|---|---|---|
| `web-late-beside-wrong-student` | 8.6 s | 7.6 s |
| `web-demo-class-asks-again` | 10.3 s | 8.3 s |

I tried once more on the demo class problem. Its hidden page check now makes one booking on the page instead of two, and all the wrong solutions are still caught. It passes and is pushed at `576ac668c`, but **it did not get faster**: over six alternating runs here, the old and new versions both took 3.77 seconds. The commit message says "a little shorter", which is true of the check but not of the time.

I'm leaving both problems as they are, as 3A suggested. The judge's hard limit is 60 seconds, and cutting further would weaken the checks. Lane 19 has nothing else open: all 20 problems pass and are pushed.

---

