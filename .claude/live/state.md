# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `9c8dea9508f7577ef1690f223bd6caae3acc4acd`
- Session: `2f3c6aca-e924-5d05-b9e7-78a81a70e952`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are a child session of the coordinator session_01MiRzQ7VxVtNYBUz4NViveH ("Parikshaa11"). The repo owner asked for lane H to run on its own machine, by workflow ("ultracode", "G aur H alag chalao").

Your only job: lane H (TP8: landing, blog, pricing, referral, hall of fame) of docs/learn/launch/workflows/tp-all.js, build -> review -> fix, on branch claude/tp-lane-h.

1. In the checkout (branch claude/learn-v2) run: git fetch origin '+refs/heads/*:refs/remotes/origin/*'. Check the checkout is at /home/user/Parikshaa-AI-Upgrade; if not, change REPO in a copy of the script.
2. Load the workflow-authoring skill, then run the Workflow tool with scriptPath <repo>/docs/learn/launch/workflows/tp-all.js and args {"seam": "ef2bd3b157911acdadf80cd5daca4b697c699e55", "lanes": ["H"], "atOnce": 1}. The seam is already built, do not rebuild it. If origin/claude/tp-lane-h already has commits past the seam, the lane continues from them.
3. Push only claude/tp-lane-h, never force. Do not push claude/learn-v2 or main, do not edit docs/PREP-TRACKER.md or docs/LEARN-HANDOFF.md, do not open a pull request (the coordinator integrates all lanes into one), and start no other lane: A-F run in the coordinator's session and G in another.
4. In the final commit messages use your own session's URL in the Claude-Session line.
5. If the usage limit nears its end, commit and push what works first.
6. When it is finished, send the coordinator (session id above) one message with send_message: final commit, checks, what is missing against the spec, shared files touched, what the owner must decide. Then stop. Keep any text to the owner short, in Hinglish.

## Claude's latest messages (newest last)

Lane H ka workflow is machine par chal raha hai: build, phir review, phir fix. Kaam sirf `claude/tp-lane-h` branch par push hoga. Khatam hone par final report coordinator ko bhej dunga.

---

