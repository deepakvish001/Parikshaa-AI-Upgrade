## Samasya

**Har tick par pool ka size chuno, photos ko urgency aur umar se do, aur faltu workers ko busy workers ko chhede bina jaane do.**

```text
Input         Output
13            2 b c
10 2 1 3 20   2 -
add 0 a 1     2 a
add 0 b 5     1 c
add 1 c 4
tick 1
add 30 d 3
tick 30
done 31 1
tick 31
done 32 2
crash 33 1
tick 33
done 34 1
```

Pehle tick par `per` 2 ke liye 3 photos hain, isliye pool 2 tak badhta hai. Urgency 1 wali photo `a` pehle haarti hai, par 31 tak umar se 3 paa kar nayi `d` ko hara deti hai. 33 ka crash `c` se uska worker leta hai, uski umar nahi.

## Samasya samjho

- Badhna jaldi hota hai, kyunki log wait kar rahe hain. Ghatna dheere, kyunki agli lehar paas ho sakti hai.
- Size me busy aur idle workers dono gine jaate hain. Crash use ghatata hai, aur sirf tick use badha sakta hai.
- Crash se lauti photo wahi purani photo hai.

> **Note:** Crash ke theek baad size `low` se kam ho sakta hai. Agla tick ise theek karta hai, aur wo growth gini jaati hai.

## Hal tak pahuncho

### Example 1: ek pool jo abhi ghat nahi sakta

`per` 1, `low` 1, `rest` 10 lo. 0 par 2 photos wait karti hain: size 2 ho jaata hai. Dono 3 par poori hoti hain. 5 ka tick 1 chahta hai, par growth sirf 5 seconds purani hai: size 2. 7 par 2 nayi photos aati hain aur unhe 2 workers taiyaar milte hain. Rest na hota to phir naya worker chahiye hota.

**Kyun ye example?** Asli zindagi me worker shuru karne me samay lagta hai. Rest pool ko har chhoti lehar par ye daam dene se bachata hai.

### Brute force

Har worker ko list me ek slot do aur har tick par saari waiting photos sort karo. Is par bharosa karna aasaan hai, par 2000 photos par wo wahi line baar baar sort karta hai.

### Optimal

Size, aakhri growth ka samay, aur 2 dictionaries rakho: waiting aur held. `want` tick ke shuru me ek baar nikalo. Jab tak koi idle hai, sabse zyada score wali photo lo. Step 3 me naya size `want` aur held photos ki ginti me se bada wala hai: yahi ek line har busy worker ko bachati hai.

## Code likho

Ek `LeafDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(waiting photos) for each photo handed out hai aur extra space O(photos in the system) hai.

Aam galti: Photos dene se pehle pool ghatana. 3 idle workers, 2 photos aur `per` 2 ho to `want` 1 hai. Pehle ghatane par 1 worker bachta hai, aur 1 photo wait karti hai jabki koi khaali tha. Pehle photos dene par 2 workers kaam me aate hain, aur sirf teesra jaata hai.

**Umar se bhoole hue ko uthao, turant badho, sabr se ghato, aur worker ko uske kaam se kabhi mat hatao.**
