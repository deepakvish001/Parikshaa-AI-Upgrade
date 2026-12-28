## Samasya

**Paas paas ki har do readings ke liye pata karo ki level har minute mein kitna badla.**

```text
Input                   Output
2                       2.000000 -2.000000 0.000000
4                       -2.000000
0.0 2.0 5.0 6.0
10.00 14.00 8.00 8.00
2
1.0 1.5
3.00 2.00
```

10 se 14 tak 2 minute mein 4 ka rise hai, slope 2. 14 se 8 tak 3 minute mein -6 ka badlaav hai, slope -2. 8 se 8 tak kuch nahi badalta, slope 0.

## Samasya samjho

- Slopes ki ginti readings ki ginti se ek kam hoti hai.
- Sign zaroori hai: 0 se upar matlab bhar rahi hai, 0 se neeche matlab khaali ho rahi hai.
- Har badlaav apne hi time ke gap se divide hota hai.

> **Note:** Derivatives ka poora vishay isi chhote hisaab se shuru hota hai. Derivative yahi slope hai jab dono readings ek doosre ke bahut paas aa jaati hain.

## Hal tak pahuncho

### Example 1: phone ki battery

Battery minute 0 par 80, minute 3 par 74 aur minute 13 par 54 dikhati hai. Badlaav -6 aur -20 hain, gap 3 aur 10. Slopes -6 / 3 = -2 aur -20 / 10 = -2 hain. Doosri giraavat badi lagti hai, par battery barabar tezi se khatam ho rahi hai.

**Kyun ye example?** Ye dikhata hai ki gap alag hon to sirf badlaav dekhna dhokha de sakta hai.

### Brute force

Readings par chalo aur pichhli reading do variables mein rakho. Har reading par dono badlaav ko divide karo. Isme `n - 1` divisions hain, jo 20,000 readings ke liye jaldi ho jaate hain, isliye ye bhi pass hota hai.

### Optimal

Yahi hisaab poori rows par ho sakta hai. Bina pehli value wali row mein har baad wali reading hai, aur bina aakhri value wali row mein har pehle wali. Inhe ghatao to saare badlaav ek saath mil jaate hain. Levels aur times dono ke liye karo, phir divide karo. NumPy har step poori row par karta hai, isliye loop nahi likhna padta.

## Code likho

Input padho, `stretch_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Time ke badlaav ko level ke badlaav se divide karna. Isse pata chalta hai ki ek unit mein kitne minute lage, aur level na badle to ye toot jaata hai.

**Slope yaani rise over run, dono taraf baad wala minus pehle wala.**
