# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `1c46bb9b0984b6e636a48e909f69b704ab137c09`
- Session: `2cb79578-da9b-59c7-9044-789b136464a2`

## Uncommitted changes

```
(none)
```

## Task list (this session)

- [completed] PR #150: CI hara + baselines + merge
- [completed] Deploy API + staging restart policy jaanch
- [pending] Contest staging par ready (pehla test contest, CONTEST.md §9.5) — phir rukna
- [pending] [ROKA] T3 staging + content pilot — owner ke kehne par hi
- [pending] [ROKA] Hire v2 — owner ke kehne par hi

## Owner's latest message

theek hai, naye chat me TP1 shuru karta hoon

## Claude's latest messages (newest last)

Aapka email abhi confirm nahi hua. Confirm wala run VM tak pahunch hi nahi paaya: SSH `Connection timed out`.

- **Ho gaya:** #153 ka staging deploy safal raha (sha `ea947133`), yaani confirm-email command ab staging par maujood hai.
- **Rukawat:** VM ka SSH kabhi chalta hai, kabhi nahi. Ek deploy pehle isi wajah se fail hua tha, dobara chalane par paas hua. Ab confirm wala run bhi isi par ruka.
- **Abhi:** confirm 3 baar, 1 minute ke antar par, dobara try ho raha hai.

**Aapke liye:** agar baar-baar SSH timeout hota hai, to VM provider ke panel me port 22 ka firewall ya VM ka load dekhna padega. Ye sirf aap kar sakte hain.

---

Aapka email confirm ho gaya: vishwakarmadeepak310@gmail.com, staging ki site `demo` par, pehli koshish me hi.

Ab aap us email se staging Learn me login karke contest me register kar sakte hain.

**Staging par ab live:**
- TP0: unslop UI, naya console menu, Learn settings aur announcements.
- `confirm-email` command.

**Aapke kaam:**
1. **DSA Cup 1 ko schedule karna:** console → Contests → DSA Cup 1 → Schedule. Iske liye 2FA (Account settings) aur privacy notice (Settings → Privacy) chahiye. Contest kal 16 Dec, shaam 6 baje IST ka rakha hai.
2. **VM ka SSH:** port 22 beech-beech me timeout karta hai. Iski wajah se ek deploy aur ek confirm pehli baar fail hue, aur dobara chalane par chale. Provider panel me firewall ya VM ka load dekh lijiye.
3. **SMTP:** baad me lagana hai, taaki email link aur invites asli me pahunchein.

Handoff update karke push kar diya hai (`e9c6aba9`).

Jab bolenge tab plan ka agla hissa TP1 (courses, sheet, lesson aur problem page, sab admin se) shuru karunga.

---

TP1 abhi shuru nahi hua: is chat ka context lagbhag bhar gaya hai (80%), aur TP1 kai din chalne wala kaam hai. Use naye chat me shuru karna hi surakshit hai.

**GitHub par save ho gaya** (`claude/learn-v2`, `1c46bb9b`):
- **Aapka faisla tracker me:** poora platform, yaani Learn aur console ka har menu, button aur message, sirf English me. Content (lessons, problems, editorials, quiz) English aur Hinglish me. Hindi UI aur Hindi content ab nahi.
- **Handoff me TP1 ka poora kram:**
  - **Seam (sabse pehle):** UI English-only karna, aur catalog ka dhaancha tay karna (migration 0099).
  - **L1:** catalog ka backend aur console me drag-se-kram wala builder.
  - **L2:** learner ke hub, roadmap, course cards aur sheet page, Basic/Core/Pro progress ke saath.
  - **L3:** lesson player: video, TOC, padhne ka %, like/bug/next.
  - **L4:** problem page: tabs, "Now your turn" MCQ, doubts/follow-ups, editor ke tabs/format/fullscreen. Saath me console me in fields ka editor.
  - **L5:** dashboard ke hisse, practice list ke 3 views, top companies aur search.
  - **L6:** console ka content manager: list, preview, picture library.
- Aapki baat bhi likhi hai: UI TUF jaisa refined aur behtar ho, par TUF ka naam, copy aur rang nahi.
- Session ki row band kar di.

Naye chat me ye prompt chipka dijiye:

```
Main is repo ka owner hoon. Pichhla session (session 13, "Parikshaa9") TP1 shuru karne se pehle context bhar jaane par ruka.
Ultracode (workflows) se kaam karo.

1. Kaam kis branch par chal raha hai, khud pata karo:
     git fetch origin '+refs/heads/*:refs/remotes/origin/*'
     git log --all --exclude='refs/remotes/origin/autosave/*' -1 --format='%H %ci' -- docs/HANDOFF.md
     git branch -r --contains <commit>
   docs/HANDOFF.md padho (canonical branch claude/learn-v2, handoff docs/LEARN-HANDOFF.md).
2. Us branch par kaam aur push. Force-push nahi, main par seedha push nahi; PR CI hara ho to tum khud merge karo (faisla 9).
3. LEARN-HANDOFF ka section 1 kram se karo (autosave, .claude …

---

Theek hai.

- Naye chat me upar wala prompt chipka dijiye. Wo `docs/LEARN-HANDOFF.md` ke "16 Dec ~04:45" wale bullet se TP1 utha lega; saara kaam aur faisle GitHub par `claude/learn-v2` me save hain.
- Is chat me ab koi background kaam ya scheduled check nahi chal raha.
- DSA Cup 1 ko Schedule karna (2FA aur privacy notice ke baad) aur VM ka SSH dekhna abhi bhi aapke haath me hai.

---

