# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/lucid-hypatia-cqc5xt`, on top of `bb39e27b773b2a75a80e0cdb834f84ac7f3e724c`
- Session: `2badd9db-7203-5c47-8876-74ff2f0bc83d`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session (session 11, "Parikshaa7") wave 2 ke baad ruka hai. Tum wahi se aage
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
   adhoora workflow ho to dobara chalao. Mere sab faisle (LEARN-HANDOFF §5) maano, khaas kar
   6 Dec ki nayi disha: content admin panel se hum daalenge, tum sirf platform banao; vision
   student learn + company hiring (job post se offer) + public events + integrity score.
   Phir §5 ka "8 Dec ~06:50 UTC" bullet kram se karo, aur mere 2 faisle (integrity score kitna
   public; pehle kya) ke hisaab se agla kaam shuru karo.
4. Har kadam ke baad commit + push, aur handoff update karke push. Har kadam se pehle limit
   dekho (list_events rate_limit_event / get_session rate_limit_info). 90% se upar ho to sab save
   karke mujhe batao. Naya chat sirf wave poori hone par; tab handoff push karke mujhe naye chat
   ka yahi prompt do. Tokens bachao: bhaari padhai aur code workflows ke agents karein, tum sirf
   nateeje padho.
5. Repo ke niyam CLAUDE.md me hain. Mujhe Hinglish me chhote updates dete raho.


Ab aapke faisle chahiye

1. Integrity score ("CIBIL") kitna public ho?
   * (a) Meri salaah: sabko sirf score, badge aur pakki galtiyon ki ginti dikhe. Poora record sirf us company ko jahan student apply kare.
   * (b) Sab kuch public. - ye rahega 
2. Ab pehle kya banaun?
   * (a) Wave 3: visuals bharna aur baaki Learn ka kaam. - phale ye 
   * (b) Integrity score.
   * (c) Hire v2, job post se offer tak. phir ye 


abbi mera goal hai learn ko launch karna ko jo baki content likhawana hai mujhe dusre ai se uske liye pura detail do taki bs usko copy paste kar du vo kaam start ksr de jo jo bhi dena hai in detail to vo content aur da questions ka sab kuch ban jaye vo tumko de dunga tum usko setup kar lena usko bad mujhe coding contest conduct karewane ke liye pura env setup chahiye build karo jiusme cheating na ho sake pura jaisa abhi open hot hai dsa questions vaisa hi open ho but complete proctered aur pura setup admin se and puri ek ek detail admin e accessible and downloadedble honi chahiye ye do part karna hai tu …

## Claude's latest messages (newest last)

