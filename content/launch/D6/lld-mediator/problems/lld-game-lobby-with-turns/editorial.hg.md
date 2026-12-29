## Samasya

**Ek lobby un guests ke liye game chalaye jo ek doosre ko jaante hi nahi.**

```text
Input            Output
12               sat
lobby den 3 10   sat
guest asha den   ready
guest ravi den   started
sit asha         not-your-turn
sit ravi         played
ready ravi       asha:6 ravi:0 | ravi
ready asha       won
play ravi 4      joined:ravi start turn won:ravi
play asha 6
table den
play ravi 10
news asha
```

asha pehle baithi, isliye wahi shuru karti hai. ravi ko ek baar mana hota hai, phir uske 10 points target tak pahunchte hain aur dono sunte hain kaun jeeta.

## Samasya samjho

- Ek se zyada guests wala har niyam lobby ka hai. Guest sirf poochta aur sunta hai.
- Jawab use milta hai jisne poocha, khabar unhe jo wahan baithe hain.
- `tell` return hone se pehle robot ki poori chaal chala sakta hai.

> **Note:** Ye apni haalat wala mediator hai: khula ya game chalu. Yahan khaali baari ka matlab khula hai, isliye dono kabhi alag baat nahi kehte.

## Hal tak pahuncho

### Example 1: teen dost aur ek robot

a, b, c aur ek robot khelte hain, aur baari b ki hai. a nikalta hai: seat number hota to baari ab c par hoti, par lobby ne b likha hai. b nikalta hai: baari c ko milti hai. c nikalta hai: sirf robot bacha, isliye wo jeet jaata hai aur use khelne ko nahi kaha jaata.

**Kyun ye example?** Teen log nikalte hain, aur har baar alag niyam faisla karta hai.

### Brute force

Players ek doosre ko rakhein aur baari khud aage dein. Jo nikle use saari lists se hatana padta hai, aur baari uski thi to ab kisi ki nahi.

### Optimal

Chaar private helpers niyam uthate hain: sab ready hon to shuru karo, game khatam karo, agli seat dhoondho, baari do. Shuru wala `ready` aur `leave` dono ka hai, khatam wala `play` aur `leave` dono ka. `leave` mein agli seat tab dhoondho jab jaane wala abhi baitha hai, phir use hatao, baakiyon ko batao aur teeno case dekho.

```text
   «interface»                          «interface»
      Table  <------- asks ---------      Guest
  sit, ready, play, leave               name, tell
      ^                                  ^     ^
      |                                  |     |
    Lobby ---- tell(news) ---------->  Player  Robot (the program's)
  seated, turn, score                  news
      |
      +--- 0..6 Guest, in order of seats
      +--- who is ready, scores, whose turn
```

## Code likho

Ek `Lobby` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a command hai aur extra space O(n) hai.

Aam galti: Baari likhne se pehle `turn` batana, ya uske baad aur kaam karna. Robot usi call ke andar khelta hai. Use mana ho jaata hai, ya tumhari baad ki lines uska kiya hua mita deti hain.

**Players ke beech ka har niyam lobby mein rakho, haalat poori karo, aur agle ko sabse aakhir mein batao.**
