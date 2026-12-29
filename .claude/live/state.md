# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/hire-l5-proctoring`, on top of `bc4cca17bdc2a0df70430b56ca36681498314fe4`
- Session: `5f3808e2-7bff-5706-a36e-708d8bcd61e2`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

(none)

## Claude's latest messages (newest last)

Both fixed. Running every console test turned up one more: the audit page needs plain words for the two new entries.

---

Everything is green. Pushing and reporting.

---

Parikshaa's operator can now free a careers address that the wrong company took. The coordinator asked me to build it before you had answered my question, so it's on the branch `claude/hire-l5-proctoring` and still yours to turn down.

**How it works**
- The operator sees a company's older addresses on its page, each with a "Free" button. A question first says what will stop working, and a reason is required.
- The address stops opening at once, and any verified company can then pick it by the usual rules. The reason is kept in both audit logs.
- The address a company uses now can't be freed while that company is verified and active. It has to be moved to another address first.
- Only Parikshaa's operator can do this. The database enforces that too, through migration 0163.

**Also fixed on the operator's pages**
- An organisation that has an address but no jobs yet now appears in the list. Before, its address couldn't have been freed there.
- For a company that isn't verified, the careers link now opens its page by Company ID, because its short address is closed.

**Checks:** all 949 console tests and 311 Hire API tests pass, and the builds and size limits are clean. I have not looked at the new buttons in a browser, and the browser tests and full project check were not run.

Do you want to keep the operator's power to free a careers address?

---

The coordinator has merged my last commit (`bc4cca17bd`) into `claude/hire-base` and needs nothing more from this lane.

The operator's power to free a careers address is included in that merge. The coordinator will name it in the pull request, so you can still turn it down there or here.

These still need people, and are listed in `docs/hire/lanes/L5.md`:
- Try the strict test on a real Android phone, an iPhone and a laptop with a second screen.
- Have someone read the Hindi in the test notice and the account deletion messages.
- Set `HIRE_LEARN_SITE` on the server. Until then, Learn and Jobs stay separate.

---

