# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `a39544a1fc3642f30ddcdb4d966814e704a0b5d4`
- Session: `fcc949cd-1a4c-5169-916e-2c207b622015`

## Uncommitted changes

```
(none)
```

## Task list (this session)

- [completed] Session 11 shuru: §6 row, autosave, task list
- [completed] T2: fix PR #138 → CI → merge → staging deploy
- [pending] T0: VM logs ka intezaar (owner), tracker Ruka hua kaam me
- [completed] Acceptance dobara + raat IST me T3 + Record row + tracker 142t–142x
- [in_progress] Wave 2 (8 lanes) aur wave 3, phir owner ko test ke liye batana

## Owner's latest message

ab hum max part limit ka features build karne me use karenge kya vision hai 

students ke learn end to end
companies ke liye aisa jaha per vo hiring kar paye job post o offer tak sab end to end 
aur public competition, hackathon, job fair, coding contest sab kuch 

usp - cheater ko remove karna hai make sure ye karna hai ki practice coding question koi technology certification project sab geneiune padha ho sab track karo aur platform ka ek cibil score banega jisase ye define hoga kaun kitna kaha kab cheat kiya hai aur ye publicly visible hoga sab kuch mila kar ek proper hard rule banega practice, contest, project, competition, hackthon, kisi companies ke interview me cheat kiya vo sab mila har dikhe 

mtlb ek platform jaha per students sab kuch padhe practice mock interview hackathon, coding contest, sab kuch phir companies ka job post se lekar complete online test interview offer realse tak ka pura platform sab build karna hai complete platform end to end baki ka content hum admin panel se upload kar lenge tumko nhi banana hai bs complete end to end platform build karo ?

## Claude's latest messages (newest last)

Limit 97% hai, isliye kam tokens me ek hi file bana raha hoon jisme content ki poori detail ho. Pehle dekh leta hoon ki writer kit aur briefs kahan hain.

---

Saari detail ek file me likh kar push kar di hai: [`docs/learn/launch/CONTENT-TODO.md`](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/blob/claude/learn-v2/docs/learn/launch/CONTENT-TODO.md) (`47c3bc76`). Jo bhi content banayega, use ye file aur isme diye links padhwa dein. Content teen tarah ka hai:

**1. DSA ke lambe editorials (sabse bada kaam)**
* S0–S5 me kul 1,672 problems hain. 10 pehle se bane hain (pilot), baaki **1,662** bachte hain.
* Lambai level ke hisaab se, aur English aur Hinglish dono me:

  | Level | Shabd (code ke bina) |
  |---|---|
  | L0 | ~3,000 |
  | L1 | ~5,500 |
  | L2 | ~9,500 |
  | L3 | ~11,000 |

* Inse 85% kam hone par gate fail karega.
* Har `item.json` me sirf ye badlega: editorial ka text, `editorial_length: {"form": "long"}` aur `version` +1.
* Statement, tests, solutions aur checker ko haath nahi lagana. Na badle to import judge ko dobara nahi chalata.
* Namoone ke liye pilot ke 3 items, style guide aur prompt ke link file me hain.
* Bhejne se pehle har batch par ye command chalwayein; English aur Hinglish dono me PASS aana chahiye:
  ```bash
  node scripts/content-validate.mjs --no-run <folder>
  ```
* LeetCode, Codeforces ya kisi aur site ka koi text ya test nahi hona chahiye.

**2. Lessons (aapke writers), pehle sirf 2 ka pilot**
* Briefs taiyaar hain: `briefs/S1/dohraao-decisions.md` aur `briefs/S2/dohraao-arrays.md`.
* Writers sirf English likhein, template `WRITER-GUIDE.md` ke hisaab se. Hinglish main karunga.
* Brief me maangi pictures: WebP ya PNG, kam se kam 1600 px chaudi, har picture ke saath alt text aur caption.
* Pilot theek laga to baaki lessons ke briefs main banaunga.

**3. Chhota kaam: 26 dry runs me step marker baantna**
* Poori list file me hai, aur theek karne ka tareeka bhi.
* Ye main bhi kar sakta hoon. Aap na karwayein to reset ke baad kar dunga.

**Wapas kaise dena hai**
* Badle hue `content/launch/...` folders ek zip me dein (raaste wahi rakhein), ya `claude/learn-v2` par PR bana dein.
* Batch me de …

---

Aapka vision samajh aaya. Plan dene se pehle, kam tokens me dekh raha hoon ki tracker ka "Master plan v2" isme se kitna pehle hi cover karta hai, aur integrity/proctoring ka kya bana hua hai.

---

Haan, vision saaf hai, aur ye repo ke tracker wale "Master plan v2" se kaafi milta hai. Aapki nayi disha handoff me likh kar push kar di hai (`a39544a1`), taaki agla session isi se chale.

**Aapka vision, chaar hisson me**
1. **Student:** poori padhai ek jagah: learn, practice, mock interview, coding contest, hackathon.
2. **Company:** hiring shuru se ant tak: job post → online test → interview → offer release.
3. **Public events:** competition, hackathon, job fair, coding contest.
4. **USP, integrity score:** practice, contest, project, certification, hackathon aur interview me jo bhi kiya, wo genuine ho aur track ho. Isse ek score bane jo dikhaye ki kaun kahan cheat hua.

Content aap admin panel se daalenge, isliye editorials, lessons aur 26 markers ab mera kaam nahi. Ab saari limit platform banane me jaayegi.

**Pehle se kya bana hai (code me maujood)**
* Learn aur practice: S0–S5 staging par live, judge, contests.
* Hire v2 ka kaafi hissa: job post, apply, pipeline, messages, company ka online test (`hire-*`, `job-test*`).
* Proctoring: photos aur camera jaanch (`proctoring*`).

Isliye kaam bilkul shuru se nahi hai. Mukhya kaam in hisson ko ek poore flow me jodna hai, aur uske upar integrity score banana hai.

**Integrity score par ek zaroori baat (imaandari se)**
"Kisne cheat kiya" sabke saamne dikhana sabse taakatwar USP bhi hai aur sabse bada khatra bhi:
* **Galat pakad:** automated jaanch (code ki nakal, tab badalna, camera) kabhi-kabhi galat hoti hai. Nirdosh student ko public me cheater dikhana uska career bigaad sakta hai, aur platform par case ho sakta hai (maanhani, aur DPDP Act 2023 ke tahat personal data ke niyam).
* **Bharosa:** students ko lagna chahiye ki system nyaypoorn hai, warna wo aana band kar denge.

Meri salaah ye design hai, jo USP ko poora rakhta hai:
* **Saboot ke saath:** har shak ke saath saboot save ho (code ki similarity, screen ki ghatnayein, photos).
* **Insaan ki jaanch aur appeal:** pakki galti tabhi maani jaaye jab koi insaan ja …

---

