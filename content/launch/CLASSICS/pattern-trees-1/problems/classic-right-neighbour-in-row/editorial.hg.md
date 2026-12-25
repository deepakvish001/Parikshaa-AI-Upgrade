## Samasya

**Chart ke har person ke liye batao ki usi row me uske turant daayen kaun khada hai.**

```text
Input   Output
6       0 3 0 5 0 0
2 3
4 0
0 5
0 6
0 0
0 0
```

Director akela hai. Row 2 me person 2 ke daayen person 3 hai. Row 3 me person 4, 2 ka hai aur person 5, 3 ka, isliye 4 ke daayen 5 hai. Person 6 akela hai.

## Samasya samjho

- Ek row me wo sab log hain jo ek hi depth par hain, left se right.
- Padosi ka boss alag ho sakta hai, upar wali row me kaafi door bhi.
- `0` ka matlab hai person apni row me aakhri hai.

> **Note:** Kisi person ke ek hi assistant ho, ya koi na ho, ye aam baat hai. Chart ka poora bhara hona zaroori nahi.

## Hal tak pahuncho

### Example 1: row ke beech me khaali jagah

Person 1 ke assistants 2 aur 3 lo, person 2 ka assistant 4, aur person 3 ka assistant 5. Row 2 par chalo: 2 par 4 milta hai, wahi row 3 ka head hai. Link se 3 par jao aur 5 milta hai. 4 ko 5 se jodo.

**Kyun ye example?** Dono naye padosiyon ke boss alag hain, aur sirf 2 aur 3 ke beech ka link ek boss se doosre boss tak le jaata hai.

### Brute force

Har row ke liye director se chart par dobara chalo aur wo depth jama karo. 80000 logon ki ek chain me 80000 rows hoti hain, yaani karib 3 billion steps.

### Optimal

Judi hui row pehle se ek list hai. Uske head par khade ho aur links follow karo. Jo bhi assistant mile, left pehle phir right, pichhle assistant ko isse jodo. Pehle wale ko agli row ka head yaad rakho. Jab kisi row se koi assistant na mile to ruk jao.

## Code likho

Input padho, `neighbours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-right-neighbour-in-row-run]]

Time complexity O(n) hai aur extra space O(1) besides the answer hai.

Aam galti: sirf bilkul agle boss ke assistants dekhna. Us boss ke koi assistant na ho to padosi aur aage hota hai.

**Bani hui row hi neeche wali row ki queue hai.**
