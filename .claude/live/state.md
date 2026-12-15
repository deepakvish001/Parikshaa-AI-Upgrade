# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `d2cad8a5c0a5a77ba135b629bad2a4592bc23a05`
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
- [completed] Integrate: coordinator wiring from lane sharedNeeds
- [completed] Integrate: checks under lock + openapi
- [completed] Integrate: PREP-TRACKER rows 143/143a-k, §9 Contests, Ek nazar me
- [completed] C6: e2e server contest sweep + seed helpers
- [completed] C6: contest-exam-load.ts + 2000 run result
- [completed] C6: contest-learner.spec.ts + face.y4m fixture
- [completed] C6: contest-console.spec.ts
- [completed] C6: contest-eye.spec.ts
- [completed] C6: checks under lock + commits
- [completed] C6 review: verify 6 findings, fix specs + load harness, rerun load, checks, commit

## Owner's latest message

next session me opne karne ke liye prompt do ?

## Claude's latest messages (newest last)

**Staging theek kar diya hai.** Learn me 502 aur console me login fail, dono ki ek hi wajah thi: staging VM par API band pada tha. Health check bhi 502 de raha tha. Console ka "email aur password nahi maane gaye" wala message bhi asal me isi wajah se aa raha tha, kyunki login ki request API tak pahunch hi nahi rahi thi.

- **Kiya:** `main` (`5180772a`) se staging par API dobara deploy kiya. Deploy safal raha, aur health check ab **200** deta hai.
- **Abhi pakka nahi:** API kyun band hua. 9 Dec ke baad koi deploy nahi hua tha, isliye ho sakta hai VM restart hua aur container apne aap chalu nahi hua, ya memory khatam hui. Agle kadam me container ki restart setting aur VM ke logs jaanchunga. Ye handoff me likh diya hai.

**Contest:** C6 (e2e + 2,000 logon ka load test) chal raha hai. Aapke kehne ke mutabik, C6 poora hote hi PR banaunga aur CI hari hone par `main` me merge kar dunga.

Kya console login aur Learn ab chal rahe hain?

---

Badhiya, staging ab theek chal raha hai.

C6 (e2e aur 2,000 logon ka load test) abhi chal raha hai. Wo poora hote hi:
1. Contest ka PR `main` ke liye banaunga.
2. CI hari hone par merge karunga.
3. Staging par deploy karke pehla test contest chalaunga.

Saath me API ke achanak band hone ki asli wajah bhi dhoondhunga, taaki ye dobara na ho.

Aaj raat 22:00 IST par staging ka T3 test apne aap chalega.

---

**C6 poora ho gaya.**

**E2E (asli Chromium browser, nakli camera ke saath):** teeno tests pass hue.
- **Learner:** register → lobby → workspace → submit → result, aur Google sign-in bhi.
- **Console (admin):** contest schedule (2FA ke saath), live wall, warning, case, void, review, appeal, publish aur downloads.
- **Phone:** phone ka camera jodna, use badalna, aur purana code dobara use hone se rokna.

**2,000 logon ka load test:**
- ✅ Koi error nahi aaya, sab 2,000 andar aaye, aur saare 8,240 submissions judge hue.
- ❌ Speed ke target nahi mile. Heartbeat, photo aur verdict me 10 se 40 second lag gaye.
- Wajah mil gayi hai: **scoreboard**. Har request par scoreboard poora dobara ban raha tha. Scoreboard band karke chalaya to sab 21–79 ms me ho gaya. Is run me API ki memory bhi 370 MB se badh kar 1.6 GB ho gayi.

**Do bug bhi mile:**
1. **System check:** pehli baar "Test" dabane par chehre ki jaanch shuru hi nahi hoti.
2. **Console:** ek dialog band karne ke baad uske peeche wala drawer Escape se band nahi hota.

**Ab kya chal raha hai:** ek workflow in teeno ko theek kar raha hai.
- Scoreboard ka hisaab ek baar ho, aur sab log wahi bana hua scoreboard dekhein. Memory ka badhna bhi rokna hai.
- Phir 2,000 wala load test dobara chalega.
- Dono bug theek honge.
- C6 ki branch bhi contest branch me judegi.

Phir ek reviewer jaanchega. Uske baad PR banakar, CI hari hone par merge karunga.

---

Contest ka saara kaam (C6 samet) `claude/learn-v2` me merge ho chuka hai, aur **PR [#150](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/150)** `main` ke liye khula hai. Handoff me agle session ka poora kram likh kar push kar diya hai (`dc91d8bd`).

**Do baatein naye chat se pehle:**
- Aaj raat 22:00 IST wala T3 check-in isi session se juda hai. Naya chat shuru karne ke baad naya session use khud chalayega, kyunki ye handoff me likha hai.
- Isi beech ek doosre session ne bhi kaam kiya. Staging ki API band thi (502); usne deploy dobara chala kar use theek kiya, aur contest ko `claude/learn-v2` me merge karke PR #150 khola. Naya session ise dekhega, aur API ke band hone ki asli wajah (container ki restart setting, VM logs) bhi jaanchega.

**Naye chat me ye prompt paste karein:**

```
Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session (session 12, "Parikshaa8") PR #150 (proctored contest) khol kar ruka hai.
Tum wahi se aage badhao. Jo ho chuka hai use dobara mat banana. Ultracode (workflows) se hi kaam karo.

1. Kaam kis branch par chal raha hai, ye khud pata karo. Default branch par mat maan lena:
     git fetch origin '+refs/heads/*:refs/remotes/origin/*'
     git log --all --exclude='refs/remotes/origin/autosave/*' -1 --format='%H %ci' -- docs/HANDOFF.md
     git branch -r --contains <commit>
   Us commit ki docs/HANDOFF.md padho. Usme kaam, canonical branch, PR aur handoff file ka naam likha hai.
2. HANDOFF.md me likhi canonical branch par kaam aur push karo. Force-push mat karna. main par
   seedha push mat karna; PR CI hari hone par tum khud main me merge kar sakte ho (mera faisla 9).
3. Us branch ko checkout karo aur handoff file ka section 1 ("Naya session") kram se karo:
   autosave aur .claude/live/state.md wapas lao, Sessions table me apni row jodo, task list banao,
   adhoora workflow ho to dobara chalao. Mere sab faisle (LEARN-HANDOFF §5 aur tracker "Faisle") maano.
   Phir §5 …

---

