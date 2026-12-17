# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `3ff068d544e4ca8ddbc80cdbb140ede29798390c`
- Session: `54a67e3a-1b40-5ebf-8477-40b68bb7e6c9`

## Uncommitted changes

```
(none)
```

## Task list (this session)

- [completed] Web: split LearnCourse into LearnToday + course-parts
- [completed] Web: search.tsx + top-streak slot, hub route + LearnHub stub
- [completed] Web: catalog.ts facade + sequence.ts + rewire consumers
- [completed] Brand: Donut in kit + css + test with axe
- [completed] Marker blocks in all hub files
- [completed] Console hub wiring: nav tabs, lazy stubs, LearnSettings scalars, actions
- [completed] Budgets, full checks, push
- [completed] L5b backend: company region + companies() briefs + patterns config
- [completed] L5b backend: search store/service/routes + tests
- [completed] L5b backend: POTD bulk fill route
- [completed] L5b web: search.tsx groups + top-streak flame
- [completed] L5b web: LearnProblems views, URL params, companies panel, donut
- [completed] L5b console: PrepAdmin region + POTD fill form
- [completed] L5b e2e specs, budgets, full checks, push
- [completed] L5a backend: counts + topics (store, service, tests)
- [completed] L5a web: PotdCard, greeting, pins, promos, topics, donut
- [completed] L5a console: promos, popular topics, patterns editors
- [completed] L5a checks, budgets, push
- [completed] L4b slice 1: chips, authored hints, predict, extras accordions
- [completed] L4b slice 2: Solutions tab (peer) + FocusBar like/timer/prev-next/report
- [completed] L4b slice 3: editor tools (tabs, copy, re-indent, fullscreen, settings, guide me, tests panel)
- [completed] L4b slice 4: e2e spec, budgets, full checks, push
- [completed] L1: store writes + tests
- [completed] L1: service + routes real + tests + openapi
- [completed] L1: console Catalog builder + css + tests
- [completed] L1: e2e catalog-admin + visual shots + checks + push
- [completed] L2b slice 1: sheet page on useSheet (header, progress, toolbar, 2-level table, About/FAQ)
- [completed] L2b slice 2: focus mode (learn-mode.ts, focus-mode.tsx, sequence ?seq=)
- [completed] L2b slice 3: e2e learn-study sheet parts, budgets, full checks, push
- [completed] L4a slice 1: store overlay/extras + publish projection + v1.2 gates
- [completed] L4a slice 2: problem view + predict/reactions/peer solutions API
- [completed] L4a slice 3: extras reproject + CLI flag + e2e seed helper
- [completed] L3: toc.tsx extract from LearnEditorial
- [completed] L3: video-embed.tsx + CSP frame-src
- [completed] L3: reactions.tsx + reading flag gate
- [completed] L3: LearnLesson 3 panes + footer + tests
- [completed] L3: e2e, budgets, full checks, push
- [completed] L2a slice 1: catalog facade + courses.ts from API sections, delete web constants
- [completed] L2a slice 2: Courses page + course page from catalog (meta line, chips, counts, About/FAQ)
- [completed] L2a slice 3: LearnHub (tabs, headline counts, timeline, cards, 5 states) + css + tests
- [completed] L2a slice 4: e2e learn-hub.spec + learn-launch update, budgets, full checks, push

## Owner's latest message

mujhe UI kaha se dikhega ye batao taki me user side and admin side dono test kar pau ?
Aapke do chhote faisle:

1. Sheet par jis module ke lessons aur coding problems ho gaye par MCQ baaki hai, us par "Done" badge dikhta hai. Ye theek hai, ya badge tab tak na aaye jab tak MCQ bhi na ho jayein? Haaa
2. Dashboard ki greeting India ke samay (IST) se ho, ya device ke samay se? Abhi device ke samay se hai. haa sahi hai 

Search aur page speed theek karne ka kaam ab shuru karun? wait

## Claude's latest messages (newest last)

Ye dono notification wahi baat batati hain jo pehle se pata hai: PR #156 ready hua aur `main` me merge ho gaya (`f0fd7d7c`). Isme naya kuch karna nahi hai.

07:06 UTC par staging deploy jaanchunga. Dekhna ye hai ki problems ki ginti lagbhag 1,918 aa rahi hai ya nahi. Uske baad handoff aur tracker update karunga.

---

Deployed; problems = 1918. Update handoff + tracker.

---

PR #156 merge hokar staging par chal raha hai. Staging ab `f0fd7d7c` par hai aur health theek hai. Deploy pehli baar me hi pass hua.

- **Ginti badli:** staging par problems ab 2,759 se ghat kar **1,918** hain. Ye sirf coding problems hain; MCQ ab quiz me gine jaate hain. Practice ka ring sirf DSA ginta hai.
- **Extras staging par:** 1,672 problems me level aur extras bhar diye. Unke editorials ka Hinglish bhi dobara likha gaya.
- **Handoff:** update karke push kar diya hai.

**Abhi baaki:**
- **Speed:**
  - Search ka jawab 3.9 second me aata hai.
  - Sheet API 491 KB bhejti hai.
  - Home aur Courses page lagbhag 10 second me poore load hote hain.
- **Staging par jo jaancha nahi ja saka:**
  - Sheet, roadmap aur practice launch settings me band hain.
  - Console ka sidebar sign-in ke baad hi dikhta hai.
- **Code ke chhote kaam (handoff me likhe hain):**
  - Ek hi setting-padhne wala code (`useShownConfig`) do jagah alag-alag likha hai.
  - Peer solution "mine" wala field abhi nahi bana.
  - Console content list ki queries staging jitne bade data par nahi jaanchi.

**Aapke do chhote faisle:**
1. Sheet par jis module ke lessons aur coding problems ho gaye par MCQ baaki hai, us par "Done" badge dikhta hai. Ye theek hai, ya badge tab tak na aaye jab tak MCQ bhi na ho jayein?
2. Dashboard ki greeting India ke samay (IST) se ho, ya device ke samay se? Abhi device ke samay se hai.

Search aur page speed theek karne ka kaam ab shuru karun?

---

Dono faisle tracker me likh diye:
- Module par "Done" badge abhi jaisa hai waisa rahega.
- Greeting device ke samay se rahegi.
- Speed ka kaam aapke kehne tak ruka hai.

Pehle "Done" badge wale sawaal ke "haa" ko maine "jaisa hai theek hai" samjha hai. Agar aapka matlab tha ki badge MCQ poore hone tak na aaye, to bata dein, wo badal dunga.

## UI kahan dekhein (staging)

**User side (Learn):** https://staging.parikshaa.org/practice/demo/
- Bina login ke bhi khulta hai. Login karke dekhna ho to apna learner email use karein; wo pehle se confirm hai.
- Launch settings me abhi sirf **Aaj, Courses aur Contests** chalu hain. Sheet, roadmap, practice, POTD, SQL jaise baaki pages kholne par Courses par bhej dete hain.
- Saare naye pages dekhne ke do tareeke hain:
  1. Address ke aakhir me `?learn_full=1` lagayein: https://staging.parikshaa.org/practice/demo/?learn_full=1. Ye sirf aapke liye poora app khol deta hai; settings nahi badalti.
  2. Ya console me **Learn → Site settings → Learn settings** se screens chalu karein. Ye sabke liye khul jayengi.
- Kya-kya dekhein:
  - Courses aur course page
  - DSA sheet (Focus mode, About/FAQ)
  - Koi lesson (3 pane, video, TOC)
  - Koi problem (extras, editor tools)
  - Practice page
  - Ctrl+K search

**Admin side (Console):** https://staging.parikshaa.org/console/
- Owner account se login karein. Publish ya schedule karne ke liye 2FA chahiye.
- Naya sidebar upar ke button ya Ctrl+\ se khulta aur band hota hai. Phone par ye drawer ki tarah aata hai.
- Kya-kya dekhein:
  - **Learn → Content:**
    - **Catalog:** "Use the launch courses" dabane se courses ki rows banti hain. Phir drag se kram badlein, English/Hinglish likhein aur publish karein.
    - **Content:** items ki list, item page, aur Form/JSON editor.
  - **Learn → Site settings:** Learn settings (screens chalu/band, level ke naam, promo cards, popular topics) aur Announcements.
  - **Contests:** naya 4-step wizard, Custom aur Classroom proctoring, MCQ wala step, aur Live  …

---

