# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sub-25`, on top of `b711e79fdc57bec516f8698852f049628039de29`
- Session: `db1ce124-bf5a-541c-9503-59d0cd01e490`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (its last part, "The subject tracks", too) and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/sub-25 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Shell track, 28 problems): sh-grep-sed, sh-awk, sh-scripting.

## Claude's latest messages (newest last)

`sh-grep-sed` (8 problems) is committed and pushed too, so 18 of the 28 are on the branch. I'm waiting for `sh-scripting` 6–10. After that I'll commit the chapter, run the duplicate check and message the coordinator.

---

The 6–10 writer says it accidentally edited the sources of problems 1–5 and then reverted the edit, so I'm rebuilding and revalidating the whole chapter before committing it.

---

All 10 scripting problems pass, and rebuilding changed nothing in the built items.

---

All 28 Shell problems are on `claude/sub-25`: 8 `sh-grep-sed`, 10 `sh-awk` and 10 `sh-scripting`. The writers' validation runs passed and the duplicate check found 0. I rebuilt and revalidated the scripting chapter myself after one writer accidentally touched another's sources; all 10 passed. I sent the coordinator the counts, and there's no pull request, as the brief asked.

What I trust least:
- **Other machines:** two awk wrong solutions depend on mawk's hash order, the grep context problem assumes GNU grep's `--` separators, and scripting problems 9–10 need `mktemp`, GNU `find` and GNU `tar`.
- **Coverage:** no scripting problem forces the learner to use `$#`, and some can be solved without `shift` or `while read`.
- **Polish:** some items have no numeric rating, and the validator warns that several editorials are long.

---

