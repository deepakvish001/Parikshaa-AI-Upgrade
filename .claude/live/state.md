# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ultracode-learn-v2-opx8f5`, on top of `9ff8b00737ae4360337edd3555132f6d4fc192aa`
- Session: `eb426b80-ab54-56ea-8823-565e77e2f8d9`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

dekho aise 500-300-400-800 jo bhi aaye number but bilkul basic se start karna hai bilkul baisc coding programming jisko kuch nhi aata hai uske hisab se FAANG MAANG Top startup me job lene ke liye vo questions topics ke sequence aur chpater reading then enoght questions jo bilkul dump bachho  bhi sikh itna enoght questions and sare topics ke detaile me explanation ho CPP AND JAVA. se DSA complete Competative programming ke  ke liye build karna hai jiska target hoga codefoces per 2000-2200 Rating Achive karna and ACM ICPC crack karna uske hisab se ye build karke laucnh kare learn phir dekhenge

## Claude's latest messages (newest last)

PR #100 par CI pass ho gaya; koi check fail nahi hua. Isme sirf docs hain, isliye ab aapke jawab ka intezaar hai: chhe sawaal, ya bas "salaah wale sab theek".

---

PR #100 par CI green hai, main branch se koi takraav nahi, aur koi tippani nahi aayi. Isliye apne aap wale check band kar raha hoon. Agla GitHub event ya aapka message mujhe wapas le aayega.

---

```
Learn ka pehla live launch sirf DSA ke 500 premium sawaalon ke saath karna hai. Har sawaal ke saath lamba editorial
aur dry run ke liye animated slider ho (step-by-step test case). Agar Claude ko har hafte ki limit ka 10 guna mile,
aur 5 ghante wali seema na ho, to banane, jaanchne aur live karne me kitne din ya hafte lagenge? Aur kya-kya karna hoga?
```
Assumptions: "premium" matlab paid (Plus) sawaal. Editorial pehle tay kiye 7–8K shabd ka. Content main (Claude) banaunga, doosra AI nahi.

## Seedha jawab: lagbhag 3 hafte

| | Kam se kam | Zyada sambhav | Zyada se zyada |
|---|---|---|---|
| Live launch | ~2 hafte | **~3 hafte** | 4–5 hafte |

10 guna limit me meri taraf se token ki kami nahi rahegi; poore kaam me 10 guna wale budget ke 1.5–2 hafte hi lagenge. Asli rukawat do cheezein hain: **insaani review** aur **aapki taraf ke kaam** (payment, production server).

## Kaam ka hisaab

**1. Platform (pehla hafta, content ke saath-saath chalega)**
- **Dry run slider:** reference solution ko ek sample input par chala kar har step ki state record hogi: array, pointer, variables. Wahi slider ke frames banenge. Isse har animation sahi hogi, kyunki wo asli code ke chalne se banti hai, haath se nahi likhi jaati.
- **Editorial page:** Learn me code tabs, slider aur premium lock.
- **Premium lock:** har sawaal par alag lock, aur Razorpay se Plus subscription.
- **Production:** server, database, backup, monitoring, email, Google login. Phir load aur security jaanch.

**2. Content: 500 sawaal**
- **Pilot:** pehle 10 sawaal banenge. Aap dekh kar manzoori denge, tab baaki sawaal usi saanche me banenge.
- **Baaki ~490:** 4–6 agent saath chalenge. Har sawaal machine gates se guzrega:
  - 5 bhashaon ka reference solution;
  - brute force aur galat solutions;
  - tests;
  - duplicate check.
- **Raftaar:** ~60–100 sawaal roz, yani generation ~5–8 din.

**3. Review: sabse badi rukawat**
- 500 × 8K = **40 lakh shabd**. Ek sawaal dhyaan se padhne me ~30–40 minute lagenge, yani kul  …

---

```
Learn ke liye DSA aur Competitive Programming ka poora curriculum banana hai, jo bilkul zero se shuru ho: aisa
learner jo programming ka P bhi nahi jaanta. Bhasha C++ aur Java.
Har topic sahi kram me ho. Har chapter me padhne wala hissa aur detailed samjhaav ho. Abhyas ke itne sawaal hon ki
kamzor student bhi seekh jaye.
Do lakshya:
(a) FAANG/MAANG aur top startup ke interview crack karna;
(b) Codeforces par 2000–2200 rating aur ACM ICPC.
Sawaalon ki ginti utni ho jitni zaroori hai (300, 500 ya 800). Pehle ye bana kar Learn launch karna hai, phir aage dekhenge.
```
Assumptions:
- Pehla kadam curriculum ka poora naksha hai: level, module, chapter, topic ka kram, har topic ke sawaalon ki ginti aur difficulty, aur prerequisites. Ye repo me likha jayega, aur aapki manzoori ke baad hi content bade paimane par banega.
- Sawaal hamare apne honge, kisi site se copy nahi.
- Premium aur public ka batwara baad me tay hoga.

---

