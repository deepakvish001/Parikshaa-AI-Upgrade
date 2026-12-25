## Samasya

**Person ko pay kaise do jab sirf object khud jaanta hai ki uske kaunse roles hain?**

```text
Input    Output
3        1400
N 2 -1   1300
D 3 1    0
V        2700
```

Nurse on call nahi hai, isliye sirf nights gini jaati hain: 1400. Doctor ko 900 aur call ke 400. Visitor koi test pass nahi karta.

## Samasya samjho

- `calls` `-1` matlab object mein `OnCall` hissa hai hi nahi.
- Surgeon doctor bhi hai, isliye dono rules pay dete hain.

> **Note:** kai pay ka total `long long` maangta hai, aur ek bada pay bhi.

## Hal tak pahuncho

### Example 1: on call surgeon

Ek surgeon ke 2 patients, 1 operation aur 3 calls hain. Nurse test null deta hai. Doctor test pass hota hai: 600. Surgeon test pass hota hai: 9000 aur. `OnCall` test doosre base tak cross karta hai aur pass hota hai: 1200 aur. Pay 10800 hai.

**Kyun ye example?** ek hi object teen alag tests pass karta hai.

### Brute force

Har exact class ke liye ek branch likho: nurse, on call nurse, doctor, on call doctor wagairah. Chalta hai, par har naya role branches dugni karta hai aur wahi paise ke rules kai baar copy hote hain.

### Optimal

Pointer par `dynamic_cast` poochta hai "kya ye object `T` bhi hai?" aur jawab mein pointer ya null deta hai. Wo inheritance ko follow karta hai, isliye surgeon `Doctor` ka test pass karta hai. Wo side mein bhi chalta hai: `Person` se `OnCall`, chahe dono ka rishta na ho, jab asli object mein dono base hon. Isliye har pay rule ka apna `if` hai, aur result jud jaate hain. Kisi class ko type code nahi chahiye.

## Code likho

Input padho, `payFor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: tests ko `else` se jodna, jo `Doctor` par ruk jaata hai aur operations ka pay kabhi nahi deta.

**Ek role, ek test, ek jod.**
