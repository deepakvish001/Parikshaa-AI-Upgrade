## Samasya

**Kai desks mein ek ginti baanto, aur jo ek desk ka apna hai use usi desk ke andar rakho.**

```text
Input      Output
4          eye-1
call eye   ear-2
call ear   eye-3
call eye   3
last eye
```

Desk baari baari usi counter se 1, 2 aur 3 lete hain, aur eye desk apna aakhri number 3 yaad rakhta hai.

## Samasya samjho

- Ginti ka ek hi maalik hai, `TokenCounter`. Koi aur usme nahi jodta.
- `lastToken()` ek desk object ki baat hai, isliye aam field hai, static nahi.
- Kiosk kisi desk ko chhoota nahi, isliye `Desk` mein rakhi ginti uske token chhod deti hai.

> **Note:** Singleton sirf counter hai; desk kitne bhi ho sakte hain.

## Hal tak pahuncho

### Example 1: gaon ke mele mein do ticket khidkiyan

`east` khidki 1 bechti hai, ek volunteer roll se 2 leta hai, `west` khidki 3 bechti hai. East ab bhi kehti hai ki uska aakhri ticket 1 hai. East band hokar phir khulti hai: last 0 hai, aur agla ticket 4.

**Kyun ye example?** Volunteer aur nayi khidki dikhate hain ki kaunsa number sabka hai aur kaunsa nahi.

### Brute force

Har desk ko apni ginti do. Aasaan hai aur turant galat: dono desk 1 se shuru karte hain aur ek hi number do baar bulaya jaata hai.

### Optimal

Har number ke liye poocho ki wo kiska hai. Chalti ginti sabki hai, isliye `getInstance()` ke peeche wale ek object mein rehti hai. Aakhri number desk ka hai, isliye `Desk` ka field hai. `callNext()` dono ko jodta hai: lo, yaad rakho, return karo.

```text
  Desk "eye"                TokenCounter (one object)
  - name, last  --------->  - one (static), count
                            + getInstance() (static)
  Desk "ear"                + nextToken(), given()
  - name, last  --------->        ^
  + callNext, lastToken           |
                            kiosk (the program's)
```

## Code likho

Ek `TokenCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(d) for d desks hai.

Aam galti: `Desk` ke andar static ginti. Jab tak sirf desk token dete hain, sahi lagti hai. Kiosk seedha counter ke paas jaata hai, aur phir do logon ke paas ek hi number hota hai.

**Sirf wahi baanto jo sach mein sabka hai, usse zyada kuch nahi.**
