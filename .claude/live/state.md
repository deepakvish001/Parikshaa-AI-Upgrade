# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `3bc4178738aaa8fc9de1e262c35b7d518f6724fc`
- Session: `2badd9db-7203-5c47-8876-74ff2f0bc83d`

## Uncommitted changes

```
(none)
```

## Task list (this session)

- [completed] Session 12 shuru: §6 row, autosave, task list
- [completed] Owner ke 8 Dec faisle handoff §5 + tracker Faisle me likhna
- [completed] Understand workflow: content format, contest/proctoring code, wave 3 state
- [completed] Content prompt pack (bahar ke AI ke liye copy-paste) docs me
- [in_progress] Proctored coding contest: design + build (admin setup, proctoring, downloads)
- [in_progress] Wave 3 (3A-3D) build → PR → main → staging
- [in_progress] Content batch script (Claude Batch API) + pilot run in child session
- [completed] Fix the prompt pack from the blind testers' reports
- [completed] Wave 3 review fix 1: MCQ figures in Learn
- [completed] Wave 3 review fix 2: wall budget reason + honest bound + T3 metric
- [completed] C1c: IntegrityStore implementation + tests
- [completed] C1c: contest-similarity.ts (copy + probe, template filter)
- [completed] C1c: IntegrityService + review routes + learner routes
- [completed] C1c: DPDP contestNoticeOf, retention, proxy guard
- [completed] C1c: erasure (ledger-store erase + learner erase + sweep hook)
- [completed] C1a: ContestStore + CodeCounterStore (+ PGlite tests)
- [completed] C1a: runner stop + JudgeQueue keyed round robin
- [completed] C1a: ExamService contest mode + invitation/results/lab guards
- [completed] C1a: contest-board.ts ICPC/IOI/freeze + cache
- [completed] C1a: ContestService + contest-routes + contest-learner-routes
- [completed] C1b: ContestLiveStore + ProctorStore implementation (+ PGlite tests)
- [completed] C1b: proctoring.ts kinds, caps, clientAt, screen snapshots + routes
- [completed] C1b: contest-lock.ts SessionLock + origin sealed + device_cloned
- [completed] C1b: ContestLiveService + live/attempt routes
- [completed] C1b: ContestSweep (lifecycle + server signals)
- [completed] C1b: wiring, stub test update, checks, openapi, commits
- [completed] C4: Contests shell (list A1, overview A3, registrations A4, results A8, kit, CSS)
- [completed] C4: ContestWizard (A2) with validation, presets, notice preview, lab
- [completed] C4: ContestLive (A5) + ContestCandidate drawer (A6)
- [completed] C4: ContestReview (A7): similarity, integrity cases, identities, appeals, reviewers setting
- [completed] C4: tests, axe, checks, commits
- [completed] C7: ContestEyeStore implementation + PGlite tests
- [completed] C7: EyeService (contest-eye.ts) + eye routes + tests
- [completed] C7: phone app EyeApp.tsx + eye.ts + eye.css + main.tsx branch
- [in_progress] C7: checks, openapi, commits
- [completed] C3: ContestApp shell, PracticeRoot hand-off, contest.css
- [completed] C3: List, Brief + SignInCard + register, SystemCheck, Board, Result, IntegrityCase
- [completed] C3: Lobby steps, overlays, ContestWorkspace, proctor seam + transport
- [completed] C3: checks (flock), budget verification, commits
- [completed] C5b: ExportJobStore implementation + PGlite tests
- [completed] C5b: storage.ts putStream/getStream (Supabase TUS + memory) + tests
- [completed] C5b: contest-export.ts worker, encryption, parts, manifest, links, download, revoke
- [completed] C5b: export job routes handlers + tests, wiring
- [in_progress] C5b: console jobs table component + test; checks; commits
- [completed] C2: detectors (fullscreen, focus, clipboard, keys, devtools, virtual camera, device)
- [completed] C2: face model + face state machine + webcam + screen snapshots
- [completed] C2: event queue, beat, useStrictProctoring hook
- [in_progress] C2: permissions-policy, checks, budget measure, commits
- [completed] C5a: pdf.ts Page.image (JPEG DCTDecode) + Courier + tests
- [completed] C5a: contest-csv.ts tables + csvCell + IST + tests
- [completed] C5a: contest-zip.ts streaming layout (safe paths) + tests
- [completed] C5a: contest-report.ts candidate PDF + tests
- [completed] C5a: ContestDownloads service + source + routes + wiring + route tests
- [completed] C5a: console ContestDownloads.tsx (A9 instant part) + test
- [in_progress] C5a: checks under lock, openapi, commits
- [completed] C1c review: erasure fixes (rename collision, defer erase, sweep resilience)
- [completed] C1c review: similarity fixes (leak groups, probes, c/cpp, yielding, pending wait)
- [completed] C1c review: integrity service fixes (identity live, summaries, identitiesPending)
- [completed] C1c review: notices + proxy guard
- [in_progress] C1c review: checks under lock and commit
- [in_progress] C4 review: fix notice preview, identity gate, case evidence, CSS overflows, identity status fetch
- [completed] C5a review: PDF fixes (fit linear, photo sampling, 10 MB cap + Flate, re-encode photos)
- [completed] C5a review: downloads fixes (data.zip cap, erased code, stub stores 501)
- [completed] C5a review: console mobile layout, checks under lock, commits
- [completed] C5b review: store fixes (revoke race, trash queue, crypto-shred)
- [completed] C5b review: worker fixes (photo retry, size estimate, claim cap, streamable files, part env, 413)
- [completed] C5b review: routes + console fixes
- [completed] C5b review: checks under lock and commit
- [completed] C3 review: live page entry/resume, session per learner, clock sync, check gate
- [completed] C3 review: workspace proctoring exits, devices latch, event queue, exits persisted
- [completed] C3 review: editor paste marking, language switch keeps code, phone step, drawer tab CSS
- [completed] C3 review: checks under lock and commits
- [completed] C7 review: verify 9 findings and fix real ones with tests
- [completed] C1a review: verify 16 findings, fix real ones with tests, check under lock, commit
- [completed] C1b review: verify 11 findings, fix real ones with tests, checks under lock, commit
- [completed] Integrate: merge 9 contest lanes into claude/contest-integrate
- [in_progress] Integrate: coordinator wiring from lane sharedNeeds
- [pending] Integrate: checks under lock + openapi
- [pending] Integrate: PREP-TRACKER rows 143/143a-k, §9 Contests, Ek nazar me

## Owner's latest message

(none)

## Claude's latest messages (newest last)

C5a aur C5b dono lanes poori ho gayi hain. Dono ka build, review aur fix commit ho chuka hai, aur dono ki branches GitHub par push kar di hain.

**C5a (downloads) me kya chalta hai:**
- scoreboard CSV/XLSX, registrations, submissions, similarity, integrity cases
- events, audit log, code ZIP, data ZIP
- har candidate ki PDF (photos, timeline, code)

Har download sirf 2FA wale admin ke liye hai, aur har download audit me likha jaata hai. Scoreboard ki file aur PDF me candidate ka asli IP C1a/C1b ke jodne ke baad hi aayega.

**C5b:** photos ka bada ZIP background job ki tarah banta hai.

Ab C1a, C1b, C3, C4 aur C7 chal rahi hain.

---

C3 aur C4 bhi poori ho gayi hain. Dono ka build, review aur fix commit ho chuka hai, aur branches GitHub par push kar di hain.

**C3 (learner ke pages):**
- Contest list, brief, system check aur lobby. Lobby me guardian ki sahmati (18 se kam ke liye), sahmati wala notice, device check, photo ID aur phone ka step hai.
- Learn jaisa workspace, scoreboard, result, aur integrity case ki appeal.
- Guardian ka alag page bhi bana hai.

**C4 (admin console):** contest banane ka wizard, live wall, review aur results.

**Jodte waqt ye 2 kaam karne honge:**
1. **C2 ki proctoring ko workspace se jodna.** Ab tak workspace me sirf full screen, camera aur heartbeat jaisa basic hissa hai. Paste rokna aur chehre ki jaanch C2 jodne ke baad hi chalenge.
2. **Web bundle ki budget lines aur vite ka ek setting.** Iske bina "core" code kai chhoti files me bat jaata hai. Fix pehle se test ho chuka hai.

Ab sirf C1a, C1b aur C7 chal rahi hain.

---

C7 (phone se desk ki photo lene wala "third eye") bhi poori ho gayi. Build, review aur fix teeno commit ho chuke hain, aur branch GitHub par push kar di hai.

**Ek baat dhyan dene wali:** console ka main bundle ab apni size limit (187 KB) par pahunch gaya hai. Lanes jodte waqt limit lagbhag 1 KB badhani pad sakti hai.

**Ab sirf C1a aur C1b chal rahi hain.** C1a me judge, register aur scoreboard hai; C1b me live nigrani hai. Ye dono contest ki neev hain. Inke khatam hote hi saari lanes ek saath jodunga.

---

**Contest ki saari 9 lanes poori ho gayi hain.** Har lane ka build, 2 reviews aur fix ho chuka hai, aur sab branches GitHub par push hain.

Aakhri do lanes ka kaam:
- **C1a:** judge, Learn learner ka contest me aana, ICPC/IOI scoreboard, freeze, guardian ki sahmati ka record, aur postpone/cancel. Review me 17 sudhaar hue.
- **C1b:** live nigrani (ek device ka lock, heartbeat, live wall, pause). Review me 11 sudhaar hue.

**Ab saari lanes jodne ka kaam chal raha hai:**
- 9 lanes ek branch (`claude/contest-integrate`) me merge ho rahi hain.
- Lanes ke beech ki wiring bhi isi me hai, jaise:
  - browser proctoring ko workspace se jodna,
  - phone ka QR,
  - PDF me scoreboard aur asli IP.
- Phir poori checks, aur ek alag reviewer poore flow ko shuru se aakhir tak jaanchega: contest banana → register → submit → live wall → case → appeal → download.
- Har kadam ke baad branch GitHub par push hogi, taaki restart ho to kuch na khoye.

**Uske baad:**
1. C6: e2e tests aur 2,000 logon ka load test.
2. PR `main` me.
3. Staging par pehla test contest.

Limit abhi "warning" par hai. 90/95% wala niyam lagu hai. Aaj raat 22:00 IST par staging ka T3 test apne aap chalega.

---

