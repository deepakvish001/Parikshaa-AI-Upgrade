## Samasya

**Un aakhri stops ko gino jinka route zyada se zyada k baar side badalta hai.**

```text
Input                    Output
10                       2
1 2 3 4 5 -1 6 -1 -1 7
1
```

Stop 4 aur 6 ke routes side nahi badalte. Stop 7 ka route do baar badalta hai, to k = 1 par ginti 2 hai.

## Samasya samjho

- Left aur right roads ki side hain.
- Sirf aakhri stops gine jaate hain.
- Pehli road ke saath compare karne ko kuch nahi.

> **Note:** Switch do lagataar roads ko compare karta hai, right roads ki ginti ko nahi.

## Hal tak pahuncho

### Example 1: zigzag route

right, right, left, left route me ek switch hai: sirf teesri road par. right, left, right me do hain, jabki usme roads kam hain.

**Kyun ye example?** Right mod ginne se dono ke liye galat number aata.

### Brute force

Har aakhri stop ka route main stop se dhoondo, phir gino. Sahi hai, par 10000 ke tree me 5000 aakhri stops se lagbhag 50 million steps.

### Optimal

Route ke switches ek ek road jodkar ban sakte hain. Bas pichhli road ki side aur ab tak ki ginti chahiye. Dono ko recursion me neeche le jao: right road ke baad left jaana 1 jodta hai, aur ulta bhi. Main stop par pichhli road nahi, to kuch nahi judta. Bina road wale stop par ginti k tak ho to 1. Dono sides ke jawab jodo.

## Code likho

Input padho, `easyLastStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-stops-with-few-direction-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: pehli road ko switch ginna.

**Neeche sirf wahi le jao jo agle kadam ko chahiye.**
