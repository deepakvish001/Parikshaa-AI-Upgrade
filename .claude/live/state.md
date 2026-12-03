# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/happy-johnson-7a11gx`, on top of `b9239dfb6755122ede704aa2827a722818fafe96`
- Session: `2b82ec19-bddb-5f4d-96f9-1d8b7a9be203`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session (session 9, "Parikshaa5") context bharne par ruka hai. Tum wahi se aage
badhao. Jo ho chuka hai use dobara mat banana. Ultracode (workflows) se hi kaam karo.

1. Kaam kis branch par chal raha hai, ye khud pata karo. Default branch par mat maan lena:
     git fetch origin '+refs/heads/*:refs/remotes/origin/*'
     git log --all --exclude='refs/remotes/origin/autosave/*' -1 --format='%H %ci' -- docs/HANDOFF.md
     git branch -r --contains <commit>
   Us commit ki docs/HANDOFF.md padho. Usme kaam, canonical branch, PR aur handoff file ka naam likha hai.
2. HANDOFF.md me likhi canonical branch par kaam aur push karo. Force-push mat karna. main par
   seedha push mat karna; PR CI hari hone par tum khud main me merge kar sakte ho (mera faisla 9).
3. Us branch ko checkout karo aur handoff file ka section 1 ("Naya session") kram se karo:
   autosave aur .claude/live/state.md wapas lao, Sessions table me apni row jodo, task list banao,
   adhoora workflow ho to dobara chalao. Mere 3 Dec ke faisle 1-10 (LEARN-HANDOFF §5) maano.
   Phir §5 ka "3 Dec ~16:30 UTC" wala bullet aur docs/learn/launch/STAGING-FINISH.md ki waves
   kram se chalao: wave 0 (#135 merge, staging deploy + import, renderer loop fix, CI, seam),
   phir wave 1 ke 8 lanes parallel, phir wave 2, 3. S0-S5 staging par poora karo, phir mujhe
   test ke liye batao.
4. Har kadam ke baad commit + push, aur handoff update karke push. Har kadam se pehle limit
   dekho (list_events rate_limit_event / get_session rate_limit_info). 90% se upar ho to sab save
   karke mujhe batao. Context ~75% par bhi handoff push karke mujhe naye chat ka yahi prompt do.
   Tokens bachao: bhaari padhai aur code workflows ke agents karein, tum sirf nateeje padho.
5. Repo ke niyam CLAUDE.md me hain. Mujhe Hinglish me chhote updates dete raho.

## Claude's latest messages (newest last)

