## Samasya

**Kisi bhi format ke track ko ek chhote interface se bajao, aur har player ki apni jagah ho.**

```text
Input                 Output
7                     60 60
runs beat 60 3 64 1   2
load 1 beat           60 64
play 1 2              -
left 1                0
play 1 5
play 1 1
left 1
```

`60 3 64 1` matlab teen second 60 aur ek second 64. Do calls ye chaar notes do do karke le leti hain, chahe doosri ne paanch maange the.

## Samasya samjho

- `Track` do jawab ka vaada karta hai: kitna lamba, aur kis second par kaunsa note.
- Jode aur steps `RunTrack` aur `StepTrack` ki andar ki baat hain.
- `noteAt` track mein kuch nahi badalta, isliye koi bhi, kisi bhi kram mein pooch sakta hai.

> **Note:** Format ko aise chhupana ki wo badle aur use karne walon ko farak na pade, information hiding kehlata hai.

## Hal tak pahuncho

### Example 1: do kamre, ek gaana

Steps `50 1 1` se `50 51 52` bante hain. Pehla kamra do notes bajata hai aur jagah 2 par hai. Doosra kamra wahi track load karke ek bajata hai: 50. Pehla kamra 52 se aage chalta hai.

**Kyun ye example?** Agar jagah track ke paas hoti, to doosre kamre ka load pehle ko shuruaat par bhej deta.

### Brute force

`load` class dekhe aur notes khud khole. Tab player ko har format ki packing pata honi chahiye. Teen par chalta hai, aur program ka `LoopTrack` chup rehta hai.

### Optimal

Har track apne tareeke se second ko note mein badalta hai. `Player` track aur ek number rakhta hai, apni jagah. `play` wahan se ant ya count tak notes maangta hai. Naya format matlab ek nayi class, aur player ko koi nahi chhoota.

```text
           «interface»
              Track  <------------- Player
       seconds, noteAt     0..1     track, place
        ^    ^    ^    ^            load, play
        |    |    |    |            left, rewind
    Plain   Run  Step  LoopTrack
    Track  Track Track (the program's)
```

## Code likho

Ek `Player` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) to play k notes hai aur extra space O(n) hai.

Aam galti: Jagah ko track mein, ya static field mein rakhna. Ek player chalta hai, aur pehla test pass hota hai. Doosra player pehle ko khiska deta hai.

**Kaise rakha hai ye chhupao, aur har user ki jagah usi ke paas rakho.**
