## Samasya

**Threads ki ek fixed crew se jobs ki lists karao aur har list ke kram mein jawab do.**

```text
Input     Output
4 3       10 12
run 5 6   -
run       left 0
close     closed
run 8     extra 0 left 0
```

Dono jobs kisi bhi kram mein khatam hon, 10 phir bhi 12 se pehle hai. Band pool ka koi thread nahi bacha aur wo agli list nahi leta.

## Samasya samjho

- Threads pool ke saath jeete hain; jobs ki list aati jaati rehti hai.
- Exception bhi baaki results jaisa ek result hai, aage `False` ke saath.
- Do caller workers ko share karte hain, results ko nahi.

> **Note:** Caller sirf `run` dekhta hai. Kitne thread hain aur kaun kya karta hai, ye andar rehta hai.

## Hal tak pahuncho

### Example 1: do worker aur ek slow pehli job

Jobs A, B aur C, do worker. A aur B shuru hoti hain. B pehle khatam hokar jagah 1 par likhti hai, uska worker C leta hai. C exception deti hai, aur error jagah 2 par jaati hai. Aakhir mein A jagah 0 par likhti hai. Caller teen ant gin chuka hai aur use A, B, C milta hai.

**Kyun ye example?** Jobs B, C, A ke kram mein khatam hoti hain, phir bhi kisi ko kuch sort nahi karna.

### Brute force

Jobs ko seedhe loop mein karo. Kram sahi hai, par das jobs jo ek ek slow jawab ka wait karti hain das guna waqt leti hain.

### Optimal

Pool ke paas ek queue aur uske threads hain. `run` har job ki jagah wali ek list aur khatam hui jobs ka counter banata hai, dono uske apne. Task matlab job aur uski jagah: wo wahin likhta hai, achha ya bura, aur khud ko ginta hai. Band karne ke liye aakhri task ke peeche har worker ke liye ek stop mark jaata hai, aur `close` sabko join karta hai.

```text
   run(jobs)                    WorkerPool
   results = [ _ , _ , _ ]      _tasks: queue ---> worker 1
        ^                          ^         \---> worker 2
        |                          |          \--> worker 3
        |   task: index + job -----+                  |
        +---- writes to its own index <---------------+

   each run has its own results; the pool has only queue and threads
```

## Code likho

Ek `WorkerPool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity about the time of all jobs divided by the workers hai aur extra space O(n) for n jobs hai.

Aam galti: `self.results` ko pool mein rakhna. Ek caller ke saath har test green hai; do caller ke saath lists mil jaati hain.

**Workers pool ke hain, results har run ke apne.**
