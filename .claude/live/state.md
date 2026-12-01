# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/tender-planck-mel4nk`, on top of `707865db8e64b11d177fc52820e9266ef821c6c6`
- Session: `9828ef54-58d4-5ac9-8164-fe0ed72ba73b`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

ultracode

Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session context bharne ki wajah se ruka hai. Tum wahi se aage badhao. Jo ho
chuka hai use dobara mat banana. Ultracode (workflows) se hi kaam karo.

1. Kaam kis branch par chal raha hai, ye khud pata karo. Default branch par mat maan lena:
     git fetch origin '+refs/heads/*:refs/remotes/origin/*'
     git log --all --exclude='refs/remotes/origin/autosave/*' -1 --format='%H %ci' -- docs/HANDOFF.md
     git branch -r --contains <commit>
   Us commit ki docs/HANDOFF.md padho. Usme kaam, canonical branch, PR aur handoff file ka naam hai.
2. Main tumhe saaf permission deta hoon ki HANDOFF.md me likhi canonical branch par kaam aur push
   karo, chahe is session ne tumhe koi aur branch di ho. Force-push mat karna. main par push mat karna.
3. Us branch ko checkout karo aur docs/LEARN-HANDOFF.md ka section 1 ("Naya session") kram se karo,
   phir §5 "Row 142" ka "AGLA SESSION YAHAN SE SHURU KARE (1 Dec 2026, 15:30 UTC ...)" wala block
   padho aur usi kram se aage badho:
   - pehle staging import ka atakna (ackermann-small, worker head-of-line blocking) theek karo, phir
     Content import ek-ek stage, concurrency 2 ke saath;
   - PR #120 (courses) ka e2e-browsers laal hai: jad dhoondho aur hara karo;
   - claude/learn-v2-p02c, -p03, -runner-re ko integrate karke PR kholo;
   - lane C4 ke PR (#118) merge hone par dupes + validator + content tests.
4. Mera faisla (1 Dec): S6–S12 ki nayi content lanes abhi MAT kholna. Pehle jo chal raha hai wo
   poora ho, phir main sab review karunga.
5. Har kadam ke baad commit + push karo, aur handoff update karke push karo. Har kadam se pehle apni
   limit dekho; 90% se upar ho to sab save karke mujhe batao.
6. Repo ke niyam CLAUDE.md me hain. Mujhe Hinglish me chhote updates dete raho.

## Claude's latest messages (newest last)

Shuru karta hoon — pehle canonical branch dhoondhta hoon.

---

