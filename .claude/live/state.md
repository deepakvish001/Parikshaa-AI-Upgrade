# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `b5f833cd1da07a869ae1bc39e7ee442d8539464e`
- Session: `a1f909b7-010a-5e7e-8817-42b53db515d4`

## Uncommitted changes

```
(none)
```

## Task list (this session)

- [pending] #135 ki CI dekho (flaky console timer test)
- [completed] 142s: brand Markdown me GFM table block
- [pending] 142r: dry run me loop ki state
- [pending] 142q H3: publish dono bhasha + live rows ka Hinglish re-project
- [completed] Owner ke faisle + go-live pending list (GO-LIVE.md)

## Owner's latest message

theek hai plan aane do aur me dsa questions complete tumse hi build karaunga bs lession ki bat kar rha hu 

but tum ye bhi batana ki best kya hoga ki me kitna kaam karke tumko de du kis format me aur tum kya khud se karoge better rhagea in both ways ye tum decide karo ki kya tum kya me karu jisase chije world class best bhi ho koi problem bhi na aayega sabse kam token limit me ho jaye taki baki limit platform build karne me use kare unko code kare features build kare aur test kare ?

## Claude's latest messages (newest last)

`check` aur `e2e-browsers` abhi chal rahe hain. Plan doc aur handoff push karne se CI dobara shuru hogi, par state bachana zaroori hai. #135 ka merge naya session CI hari hone par karega.

---

Sab push ho gaya (`d9ef6cee`).

## Aap content denge to kitni limit bachegi (S12 tak)

Ye hisaab plan ke naap se hai: abhi S0–S5 ke 1,672 editorials me kul ~8.7M shabd hain. S6–S12 me ~1,945 sawaal aur ~165–178 chapters bache hain.

| Kaun likhe | Claude ki limit kitni lagegi (sirf content text) |
|---|---|
| **Sab main likhun** (S0–S5 ke editorials 8–10k shabd tak lambe + S6–S12 poora, dono bhasha) | ~150M output + ~4.5B input tokens. Yaani **~3–5 hafte ki poori limit**, sirf text par |
| **Text aap dein**, main brief + organise + upload + validator karun | ~15–25M input tokens. Yaani **~1–2 din ki limit** |

Text likhne ki **~95% limit bach jaati hai**. Wo limit platform banane me lagegi (waves 0–3).

Do baatein aur:
- **Pictures:** DSA ke dry-run pictures code apne aap banata hai, solution chalakar. Unke liye aapko kuch nahi banana, aur inme limit bhi kam lagti hai. Lesson ki concept pictures (diagram, illustration) aap ya aapke designer dein, kyunki main wo achhi nahi bana sakta. Inse limit bahut kam bachti hai, par quality achhi aati hai.
- **Tests aur reference solutions:** S6–S12 ke DSA sawaalon ke ye main banaunga, jab tak aap na dein. Ye kuch din ki limit lega. Writer kit me inka format bhi dunga. Aap dein to aur bachega, par judge par pass hona phir bhi zaroori hai.

**Kharch par chetavni (aapka paisa):** sirf S0–S5 ke editorials 8–10k shabd me, dono bhasha me, ~32.8M shabd bante hain. Ye lagbhag 11,000 writer-din hain, yaani 50 writers ko ~220 din lagenge. **Meri salaah:** writers sirf English likhein. Hinglish main translate karun aur aapki team jaanch le. Isme meri ~3–5 din ki limit lagegi, aur writers ka aadha kaam bach jayega. Haan ya na batayein.

## Naye chat ka prompt

```text
Main is repo ka owner hoon. Is repo ka bada kaam kai Claude sessions aur accounts me chal raha
hai, aur pichhla session (session 9, "Parikshaa5") context bharne par ruka hai. Tum wahi se aage
badhao. Jo ho chuka hai use dobara mat banana. Ultracode (workflows) se hi kaam karo …

---

Theek hai, faisla badla hai: **DSA poora main banaunga, sirf lessons aapke writers.** Kaam ka sabse achha bantwara maine niche tay kiya hai. Pehle ise handoff me darj karta hoon, taaki naya session isi par chale.

---

Plan aa chuka hai: [`docs/learn/launch/STAGING-FINISH.md`](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/blob/claude/learn-v2/docs/learn/launch/STAGING-FINISH.md). Kaam ka bantwara maine niche tay kiya hai, aur ise handoff me faisla 11 ki tarah darj kar diya hai (`b5f833cd`).

## Aap kya karein (sirf lessons)

**Writers English me likhein**, ek simple Markdown template me jo writer kit me dunga:
- Upar lesson ki pehchaan: slug, title, stage, chapter.
- Sections `## [concept] Heading` jaise.
- Zaroori baat ke liye `> [!NOTE]` box.
- Steps wale hisse `[!STEPS]` me, jo platform par slider banenge.
- Chalne wala code ```` ```cpp run ```` me, jo lesson ke andar hi run hoga.
- Picture `![alt](images/x.webp "caption")` se.
- Har lesson ke aakhir me 3–5 chhote quiz sawaal.

**Concept pictures aap banwayein:** WebP ya PNG, kam se kam 1600 px chaudi, har ek ka alt aur caption. Kaunsi picture me kya dikhe, ye har topic ke brief me likha hoga.

**Har chapter ka ek folder ya zip dein.** Pehle sirf 2 lessons dein (pilot). Main unhe upload karke aapko dikhaunga, aur jo kami ho wo template me theek karunga. Phir baaki lessons.

## Main kya karunga

- **DSA poora:** statement, tests, solutions, checkers, dry-run pictures (code se apne aap), aur editorial.
- **Lessons ke liye:**
  - har topic ka brief;
  - Hinglish anuvaad (lessons chhote hain, to ye sasta hai; aapki team ek nazar dekh le);
  - SEO fields;
  - validator;
  - rich UI me upload: slider, pictures, code tab, tables.

## Kam tokens me world class kaise hoga

1. **Editorial ki lambai level ke hisaab se:**

   | Level | Lambai |
   |---|---|
   | L0 (aasan) | ~3k shabd |
   | L1 | ~5–6k |
   | L2 | 8–10k |
   | L3 (sabse mushkil) | 10k+ |

   Sab editorials ka dhaancha EDITORIAL-STYLE wala hi rahega. Duniya ke best editorials ki lambai mushkil ke saath badhti hai. "Do number jodo" par 10k shabd me bharti hogi, aur learner use chhod dega. Isse quality behtar rehti hai aur kharch kaafi ghatta hai. **Agar aap har level …

---

