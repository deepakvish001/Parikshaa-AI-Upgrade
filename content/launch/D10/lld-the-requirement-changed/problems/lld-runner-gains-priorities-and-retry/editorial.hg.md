## Samasya

**Agla job priority se chuno, retry ka faisla plan par chhodo, aur do tarah ke pause alag rakho.**

```text
Input                 Output
12                    yes
runner                yes
plan calm fixed 2 1   bake mail
job mail 3 calm 1     bake 1
job bake 5 calm 0     mail 1
ready                 waiting
tick                  -
tick                  ready
state mail            mail 2
tick                  done
state mail
tick
state mail
```

`bake` ki priority 5 hai, wo pehle chalta hai. `mail` clock 2 par fail hota hai aur 2 + 1 + 1 = 4 se chal sakta hai, isliye clock 3 khaali jaati hai.

## Samasya samjho

- Purana runner ek run ke baad job ko bhool jaata hai. Ab job attempts ke beech zinda rehta hai, isliye use apna object chahiye.
- Paused hona aur waiting hona alag baatein hain: paused job wapas aaye to ho sakta hai uska wait khatam ho chuka ho.
- `state` aur `ready` agle tick ki baat karte hain, isliye dono `clock + 1` ke saath poochte hain.

> **Note:** Job chalte waqt doosra job submit kar sakta hai, isliye pehle job chuno, tab use chalao.

## Hal tak pahuncho

### Example 1: do jobs, ek plan

Plan 1 se double hota hai. Job A clock 1 par fail hota hai aur clock 3 se chal sakta hai. Job B clock 2 par fail hota hai, uska bhi pehla attempt, isliye wo bhi 1 rukta hai aur clock 4 se chal sakta hai.

**Kyun ye example?** Plan ko har baar attempt ka number milta hai aur wo kisi ko yaad nahi rakhta.

### Brute force

Ready, waiting aur paused jobs ki lists, aur har command par idhar se udhar. Jo job wait karte hue pause ho, use apni alag list chahiye, aur submit ka kram raaste mein kho jaata hai.

### Optimal

`Task` attempts, pause aur wo clock rakhta hai jab se wo chal sakta hai, aur `canRun(clock)` ka jawab deta hai. Runner tasks chhaant kar unhe stable sort se priority par lagata hai, aur pehla chalata hai. Uska apna stop ek aur field hai jo kisi task ko nahi chhoota.

```text
  Runner                      Task                     «interface» Job
  clock, stopped    0..*      priority, attempts  ---->  run(attempt)
  submit, tick   ---------->  readyAt, paused, end
  pause, resume    owns       canRun(clock)            «interface» RetryPlan
  pauseAll, state             run(clock)          ---->  waitAfter(attempt)
                                                          ^    ^    ^
                             one plan, many tasks         |    |    |
                                              FixedRetry -+    |    |
                                              DoublingRetry ---+    |
                                              ZigzagRetry ----------+
                                              (the program's)
```

## Code likho

Ek `Runner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(j log j) for a tick, with j jobs hai aur extra space O(j) hai.

Aam galti: Runner ko rokne ke liye har job ko pause kar dena. Phir kisi ko pata nahi ki user ne pehle se kaunse jobs pause kiye the.

**Har baat ek hi baar rakho, us object mein jiske baare mein wo hai.**
