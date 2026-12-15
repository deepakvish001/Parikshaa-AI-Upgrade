# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/lucid-dirac-xt7ld2`, on top of `5180772a8447b81ff5ac3f8f3e6cff93b7585d6a`
- Session: `2cb79578-da9b-59c7-9044-789b136464a2`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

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
   Phir §5 ka "15 Dec ~06:30 UTC (session 12 ka aakhri)" bullet kram se karo:
   PR #150 ka CI aur baselines → merge → Deploy API → staging API ki restart jaanch → staging par
   pehla test contest → T3 staging raat IST → content pilot (CONTENT_BATCH_API_KEY ke baad).
   Uske baad mera kram: Hire v2 (job post se offer tak).
4. Har kadam ke baad commit + push, aur handoff update karke push. Har kadam se pehle limit
   dekho (get_session rate_limit_info). Chalta kaam 95% tak poora ho sake to poora karo, warna
   90% par sab save karke mujhe batao. Lane branches aur adhoora kaam hamesha GitHub par backup karo.
   Naya chat sirf wave poori hone par; tab handoff push karke mujhe naye chat ka yahi prompt do.
   Tokens bachao: bhaari padhai aur code workflows ke agents karein, tum sirf nateeje padho.
5. Repo ke niyam CLAUDE.md me hain. Mujhe Hinglish me chhote updates dete raho.

## Claude's latest messages (newest last)

