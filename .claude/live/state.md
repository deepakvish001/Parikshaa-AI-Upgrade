# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/eloquent-brown-99cymq`, on top of `b9239dfb6755122ede704aa2827a722818fafe96`
- Session: `a1f909b7-010a-5e7e-8817-42b53db515d4`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session (kisi doosre account par) limit ki wajah se ruka hai. Tum wahi se aage
badhao. Jo ho chuka hai use dobara mat banana. Ultracode (workflows) se hi kaam karo.

1. Kaam kis branch par chal raha hai, ye khud pata karo. Default branch par mat maan lena:
     git fetch origin '+refs/heads/*:refs/remotes/origin/*'
     git log --all --exclude='refs/remotes/origin/autosave/*' -1 --format='%H %ci' -- docs/HANDOFF.md
     git branch -r --contains <commit>
   Us commit ki docs/HANDOFF.md padho (git show <commit>:docs/HANDOFF.md). Usme kaam, canonical
   branch, PR aur handoff file ka naam likha hai.
2. Main tumhe saaf permission deta hoon ki HANDOFF.md me likhi canonical branch par kaam aur push
   karo, chahe is session ne tumhe koi aur branch di ho. Force-push mat karna. Default branch
   (main) par push mat karna.
3. Us branch ko checkout karo aur us kaam ki handoff file ka section 1 ("Naya session") kram se
   karo:
   - autosave branch se adhoora kaam aur .claude/live/state.md (pichhle session ki task list,
     mera aakhri sandesh, uske aakhri sandesh) wapas lao;
   - Sessions table me apni row jodo;
   - Tasks table se apni task list banao;
   - koi workflow adhoora ho to use wahi se dobara chalao;
   - phir agla kadam uthao.
4. Har kadam ke baad commit + push karo, aur handoff update karke push karo. Limit kabhi bhi
   khatam ho sakti hai, isliye koi bhi kaam ya faisla sirf apne paas mat rakhna. Har kadam se
   pehle apni limit dekho (handoff me tareeka: list_events rate_limit_event). 90% se upar ho to
   turant sab save karke mujhe bata do ki doosre account se shuru karun. Context window ~75% bhar
   jaye to bhi yahi: handoff update karke push karo, phir mujhe naye chat ka ye hi prompt do.
   Tokens bachao: bhaari padhai aur code workflows ke agents karein, tum sirf nateeje padho.
5. Repo ke niyam CLAUDE.md me hain. Mujhe Hinglish me chhote updates dete raho.

## Claude's latest messages (newest last)

Shuru karta hoon: pehle pata karta hoon kaam kis branch par chal raha hai.

---

