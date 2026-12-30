## Samasya

**Har student ke liye wo server dhoondho jis par is minute sabse kam lessons chal rahe hain.**

```text
Input     Output
7         v1
2 v1 v2   v2
0 60      v1
0 5       v2
3 10      v2
5 10      v1
6 10
13 10
```

60 minutes ka lesson ek student ko `v1` par rakhta hai. `v2` ka 5 minutes ka lesson 5 par khatam hai, isliye minute 5 aur 6 ke students `v2` ko milte hain. 13 par `v1` ka ek lesson khatam hota hai, aur `v1` par phir kam hain.

## Samasya samjho

- Ginti abhi ki baat hai, din bhar ki nahi: jo student ja chuka wo load nahi hai.
- Lesson apne start se end tak ke minutes leta hai, par end wala minute nahi.
- `full` ka matlab hai ki har server `limit` par hai; sabka video rokne se mana karna behtar hai.

> **Note:** Class ke paas ghadi nahi hai. Lesson kaagaz par hi khatam hota hai jab tak agla `start` samay lekar na aaye.

## Hal tak pahuncho

### Example 1: ek shaant ghanta

2 servers, `limit` 5. 0 par 3 lessons aate hain: 10 minutes `v1` par, 90 `v2` par, 20 `v1` par. Agla student 30 par aata hai. `v1` ke dono lessons khatam hain, isliye ginti 0 aur 1 hai aur `v1` chuna jaata hai.

**Kyun ye example?** Sirf ek khatam lesson hatate to dono ki ginti 1 hoti. Jawab kismat se sahi ho sakta tha, par ginti wahan se aage galat rehti.

### Brute force

Din ke saare lessons rakho aur har student ke liye gino ki kaun dekh raha hai. 2000 students par ek jawab ke liye 2000 tak checks, lagbhag sab un logon ke jo ja chuke hain.

### Optimal

Har server ki ginti rakho aur end aur server ke pairs ka heap. Har call par jab tak sabse pehla end `now` ya usse pehle hai, nikalo aur ginti ghatao. Phir sabse kam ginti wala pehla server lo. Har lesson ek baar andar jaata hai aur ek baar bahar.

## Code likho

Ek `LeastBusy` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + log q) per call, taken over all calls hai aur extra space O(q) hai.

Aam galti: Bheji gayi requests ki ginti ko load maan lena. Tab dheemi requests me phanse server ko utni hi nayi milti hain jitni khaali server ko, aur wo aur dheema hota hai.

**Least connections utna hi achha hai jitni uski ginti, isliye chunne se pehle ginti saaf karo.**
