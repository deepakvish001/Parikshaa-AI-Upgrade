## Samasya

**Form ko uski states se le jao, sirf sahi insaan ko badhane do, aur aisi history rakho jo hamesha sach ho.**

```text
Input                 Output
7                     OK
form f1 asha          OK
centre f1 asha pune   WRONG_STATE
submit f1 asha        OK
submit f1 asha        LOCKED pune
lock f1 clerk         asha:DRAFT>SUBMITTED clerk:SUBMITTED>LOCKED
state f1
history f1
```

asha centre likhti hai aur submit karti hai. Uska doosra `submit` fail hota hai kyunki state pehle dekhi jaati hai. Clerk form lock karta hai, isliye history mein do moves hain.

## Samasya samjho

- Har method ki ek state hai jahan se wo shuru hota hai, aur ek insaan jiska wo hai. Kuch chhoone se pehle dono dekhe jaate hain.
- `setCentre` form badalta hai par uski state nahi, isliye wo history mein nahi hai.
- Jab form `LOCKED` hai, aakhri move hamesha lock hi hota hai.

> **Note:** Jo history wahi method likhe jo state badalta hai, wo state se alag baat keh hi nahi sakti.

## Hal tak pahuncho

### Example 1: ravi ka form

ravi submit karta hai, aur clerk lock: SUBMITTED se LOCKED. Clerk unlock karta hai aur form phir SUBMITTED hai. ravi correct karta hai, head lock karta hai. Ab clerk ko mana hai, aur head ka unlock CORRECTED par le jaata hai.

**Kyun ye example?** Wahi `unlock` call do alag states mein khatam hota hai, isliye target dekhna padta hai.

### Brute force

Lock karne wale ka field jodo, lock se pehle ki state ka, "correct hua" ka. Phir har method ko sab sahi rakhne padte hain, aur ek bhooli hui line aisa bug hai jo hafton tak nahi dikhta.

### Optimal

Har public method check karta hai aur phir private `move` call karta hai. Wo likhta hai kisne, kahan se aur kahan tak, aur state badalta hai. `unlock` aakhri note padhta hai: uska `who` hi sahi insaan hai, uska `before` hi target. `history()` copy deta hai.

```text
  ExamForm -------------------> «enum» State
  - student, centre, state 1    DRAFT SUBMITTED CORRECTED LOCKED
  - history ---------> Move
  + setCentre()   0..* who, before, after
  + submit(), correct()
  + lock(), unlock()  --------> «enum» Result
  + history()                   OK WRONG_STATE WRONG_PERSON NO_CENTRE

  DRAFT --> SUBMITTED --> CORRECTED
              ^  |          |  ^
              v  v          v  |
              LOCKED (unlock goes back to where it came from)
```

## Code likho

Ek `ExamForm` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a move, O(m) for the history hai aur extra space O(m) hai.

Aam galti: Andar ki list hi de dena. Jo use khaali kare wo beeta hua kal mita deta hai, aur `unlock` ko pata nahi rehta kahan jaana hai.

**State ek hi jagah badlo, aur history usi jagah likho.**
