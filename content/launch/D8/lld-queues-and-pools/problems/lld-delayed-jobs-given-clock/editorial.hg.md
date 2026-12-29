## Samasya

**Di hui clock par planned jobs ko unke due time ke kram mein chalao, jabki doosre threads plan aur cancel karte rahein.**

```text
Input          Output
7              1
after 5 chai   2
every 3 bell   3
next           1: bell
tick 3         2: chai bell
tick 3         9
next           no
cancel 1
```

Time 3 par bell bajti hai aur 6 ke liye plan hoti hai. Time 6 par chai, jo 5 par due thi, pehle chalti hai, phir bell, jo aage 9 par jaati hai.

## Samasya samjho

- Job ki jagah uske due time se tay hoti hai, phir ticket se, kabhi is se nahi ki kisi ne kab dekha.
- Ek baar wali job shuru hote hi plan se nikal jaati hai; baar baar wali shuru hone se pehle wapas jaati hai.
- Scheduler ko clock bahar se milti hai. Test ek line mein das saal aage jaa sakta hai.

> **Note:** Jobs anjaan code hain. Wo slow ho sakti hain, exception de sakti hain, ya scheduler ko phir call kar sakti hain.

## Hal tak pahuncho

### Example 1: do period ke upar se chhalaang

0 par `every(4, bell)` aur `after(6, milk)` plan hote hain. Clock 9 par kood jaati hai. 4 wali bell chalti hai aur 8 ke liye wapas jaati hai. 6 wala milk chalta hai, phir 8 wali bell, jo 12 ke liye wapas jaati hai. `run_due()` 3 deta hai.

**Kyun ye example?** Baar baar wali job ko usi call ke chalte waqt plan mein wapas jaana padta hai.

### Brute force

List rakho aur har baar chalane se pehle sabse chhota due time dhoondho. Ek thread ke saath sahi hai, par har search poori list dekhti hai.

### Optimal

`(due, ticket)` ka heap sabse pehli job deta hai aur map batata hai kaunse ticket abhi zinda hain. Cancel hua ticket sirf map se hatta hai, uski heap entry baad mein chhod dete hain. `run_due` teen kadam dohrata hai: lock lo, ek job nikaalo, lock chhodo; job chalao; phir dekho. Job chalne se pehle nikaal li jaati hai, isliye doosra thread wahi job kabhi nahi le sakta.

```text
  any thread                     Scheduler               Clock
  after, every, cancel ----->  _heap (due, ticket) ---> now()
  next_due                     _jobs ticket -> job, period
                                     ^
  run_due():                         | under the lock, very short
     repeat                          |
        take one due job  -----------+
        run it            (no lock here)
     until none is due
```

## Code likho

Ek `Scheduler` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) for a job planned or taken hai aur extra space O(n) hai.

Aam galti: Job ko `with lock` ke andar call karna. Tab tak chalta hai jab tak kisi job ko, ya jis thread ka wo wait karti hai use, scheduler ki zaroorat na pade. Phir dono hamesha wait karte hain.

**Kya karna hai ye tay karne ke liye lock pakdo, karne ke liye chhod do.**
