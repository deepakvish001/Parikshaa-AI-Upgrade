## Samasya

**Island 1 se island n tak 2 ya 3 ke jumps se jao aur sabse zyada collect karo.**

```text
Input             Output
6                 16
5 100 -2 4 -1 7
```

Values 5 100 -2 4 -1 7 me island 6 tak raaste 1, 3, 6 se 10 aur 1, 4, 6 se 16 dete hain. To jawab 16 hai.

## Samasya samjho

- Har jump kam se kam ek island ko paar karta hai.
- Sirf wahi islands ginte hain jahan boat rukti hai.
- Ant theek island n par hona chahiye.

> **Note:** Island 2 tak kabhi nahi pahunch sakte, to uski badi value ek jaal hai.

## Hal tak pahuncho

### Example 1: ek toll wale paanch islands

Values 2 9 -4 1 6 lo. Island 5 par island 3 ya island 2 se aate hain, aur island 2 tak pahunch nahi. To raasta 1, 3, 5 hai aur 2 - 4 + 6 = 4 milta hai.

**Kyun ye example?** Toll dena padta hai kyunki koi aur raasta aakhri island par khatam nahi hota.

### Brute force

Har island se dono jumps try karo aur best finish rakho. Raaste exponential badhte hain, 100000 islands nahi sambhalte.

### Optimal

Island i par aakhri jump i - 2 ya i - 3 se aata hai. To i ka best total uski value aur un do ke bade best ka jod hai. Jin ka koi pahunchne layak pichhla nahi, wo unreachable mark rehte hain aur kabhi use nahi hote. Baayen se daayen ek pass sab bhar deta hai, jawab island n par hai.

## Code likho

Input padho, `mostPearls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pearl-boat-skips-next-island-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: unreachable islands ko zero se shuru karna, jisse namumkin raaste mumkin lagte hain.

**Unreachable state ko zero wali state se alag rakho.**
