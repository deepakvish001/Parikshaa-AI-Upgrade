# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/funny-planck-xvzfkp`, on top of `128650c02dfdbc757a6267088e5a0783d2678fd2`
- Session: `abde29f3-1c0c-5994-9bff-7341d615279a`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane S of the build in docs/learn/ML-WEB-BUILD.md (read it first, then docs/learn/CODE-STUDIO.md sections 1, 2, 3.2, 4, 6 and 9). Work only on branch claude/web-lane-studio, push often, open no pull request: the coordinator (the session that created you) joins the lanes. The owner wants this live within about an hour or two, at premium quality, so start at once and use subagents for independent parts, each with files of its own.

Goal: the first part of Code Studio: web problems with several files, a live preview, and checking of HTML, CSS and JavaScript.
1. Studio in the browser: file list (add, rename, delete where the problem allows it; read-only files), tabs, the CodeMirror 6 editor the site has (HTML, CSS and JS modes), a live preview beside it with width buttons (phone, tablet, desktop), the page's console, a Tests panel, reset, autosave to the learner's account as the DSA workspace does, resizable panes, usable at 360 px (panes become tabs), light and dark. It should feel like VS Code but look like us (docs/learn/DESIGN-SYSTEM.md). No Tailwind, no shadcn, no Monaco.
2. Preview safety: the learner's page runs in an iframe with `sandbox="allow-scripts"` and no `allow-same-origin`, no network beyond what the problem gives, its own CSP, messages checked by source and shape, loops that never end do not freeze Studio for good. It must never reach our cookies, storage or API. A separate preview domain (section 6) needs the owner's DNS: build so that it can be switched to one by a setting, and say so in your last message.
3. A web problem as content: a new content type with schema, gate, publish and store, in the manner of dsa-problem (docs/content/CONTENT-FORMAT.md): statement and Hinglish, starter files, reference files, wrong solutions that must fail, visible and hidden checks, hints, editorial. Track family "web" (lane P gives the pages and the family; agree with it through the coordinator if needed), folders W0, W1, ...
4. Checks are data or small test programs written by us, run against the learner's files: structure (tags, labels, alt, form fields), behaviour (click, type, keyboard, what the DOM then shows), computed style and layout (flex, grid, at several widths), accessibility basics. Run happens in the browser at once. Submit must be judged on the server: never trust the browser's result. Look at the runner (packages/runner, Dockerfile.runner, gVisor, one process a run, no network) and docs/STAGING.md for the machine's size, and choose the smallest honest way: headless Chromium in a container of its own under the same sandbox if the machine can hold it, otherwise a DOM engine for structure and behaviour with layout checks left out and said so. A learner's page is hostile code: write down what stops it from reading hidden checks, faking a pass, staying alive or reaching the network, and test each of those.
5. Ten pilot web problems of our own, easy to medium (2 HTML, 3 CSS, 3 DOM, 2 small components), each with checks that catch  …

## Claude's latest messages (newest last)

The fixes that make Studio's Run match the judge are now committed and pushed to `claude/web-lane-studio` (`1d7b837ec`). They aren't fully verified yet, and the commit message says so.

- **Done:** the type check is clean, and 39 of the 91 problems have been compared with no differences.
- **Still running:** the rest of that comparison, then the affected tests and the full Studio browser test.

The coordinator was told it can join the earlier commit, `10ab44ad2`. I'll report when this newer one has passed, or push a fix if something turns up.

---

I'll take the base's wording there. Now the measurements: Express alone, FerretDB with the official MongoDB driver, and Next.js, each natively and under gVisor.

---

I broke this session's container, and it needs a restart before I can work here again. A throwaway test script of mine mounted a second `/proc` (the folder Linux tools depend on) over the real one. Since then no command or file tool runs. The repair is one `umount` command, but the only terminal tool still working blocks it in its settings, and I didn't work around that. Only this container is affected.

**Where the work stands**
- All code is pushed to `claude/web-lane-studio` (`f956f5c7f`).
- `10ab44ad2` is the commit to join. All ten suites passed just before it, and I retested what changed after that.
- The newer fixes that make Studio's Run match the judge are not fully verified. The incident spoiled their last test runs, so I'll repeat them after the restart.

**Design for Node, Express and MongoDB**

No code is written. The coordinator has the full design by message, but it isn't in the docs yet. My recommendations:
- **Running code:** learners' programs run only on our judge, and Run is limited the way DSA's Run is.
- **MongoDB:** build a small in-memory server of our own and compare it with real MongoDB in CI. The light alternative I tested, FerretDB, lacks `$lookup` and `$avg`, which the course needs.
- **Next.js:** wait for a bigger machine. One small build used 16 seconds of processor time and over 500 MB under our sandbox.

**Decisions for the owner**
- **MongoDB licence:** if we use the real MongoDB server instead of our own, its licence (SSPL) needs a legal look first.
- **Next.js:** is a machine with at least 4 CPUs and 16 GB worth paying for?

Will you restart this session's container so I can work again?

---

I'm still stuck: the container's `/proc` is covered, so no command runs here until it is restarted. The coordinator passed on two more Run differences: `-3` typed in a number field, and Backspace not reaching React. From reading the code, my last pushed fixes should already cover both, but I haven't tested either. I've told the coordinator that.

📌 **Chat checkpoint: 🔴 Red**

**Goal:** Build Code Studio (web problems with live preview, Run and judged Submit) on `claude/web-lane-studio`, reporting to the coordinator session.

**Decisions made:**
- Submit is judged in headless Chromium in its own gVisor container.
- TypeScript 6.0.3 and our own React 19.3.1 build are used in both browser and judge.
- The `webStudio` switch stays off; our migration is 0123.

**Changed / rejected:**
- Migration 0121 → 0123.
- One `web` track → `web-w0` to `web-w5`, with slugs starting `web-`.
- FerretDB rejected (no `$lookup` or `$avg`).

**Key details:**
- Joined by the coordinator: `10ab44ad2`.
- Branch tip: `f956f5c7f`, not fully verified.
- Test worktree: `/home/user/wt-studio2`.

**Done so far:**
- Parts one and two, and 14 example problems.
- Cards for 200 TypeScript and React problems.
- All ten suites passed on `48d80dd17`.
- Server-side design sent by message.

**Open / next steps:**
1. Restart the container.
2. Test `-3` and React Backspace; rerun the 91-problem comparison and the browser tests.
3. Write the design into `docs/learn/WEB-STUDIO.md`.
4. Wait for the four design answers before writing any server code.

**Rules to remember:**
- Never deploy, and open no pull request.
- Push only to this branch.
- Leave `docs/PREP-TRACKER.md` and the handoff files to the coordinator.
- Never copy other sites' problems.
- Keep slow commands short.

⚠️ **Health:** The chat is very long, and my `/proc` mistake shows that throwaway tests need more care.

🔴 I'd move to a fresh chat now. Run `/amhandoff` and I'll write a file that brings the new chat fully up to speed.

💡 The code word is …

---

