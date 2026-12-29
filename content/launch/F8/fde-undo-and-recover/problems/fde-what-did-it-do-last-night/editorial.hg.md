## Samasya

**Har step ke liye batao ki log ke ant mein wo kahan khada hai.**

```text
Input
1
[{"kind": "look", "say": "Order R-310 read", "result": "ok"}, {"kind": "do", "no": 2, "say": "Van booked for Ravi", "result": "ok"}, {"kind": "do", "no": 3, "say": "Lift booked for 5 pm", "result": "refused", "why": "office closed"}, {"kind": "undo", "of": 2, "result": "ok"}, {"kind": "do", "no": 5, "say": "Bed B-2 held", "result": "ok"}, {"kind": "do", "no": 6, "say": "Time sent to Asha", "result": "no answer"}]

Output
{"check": ["Time sent to Asha"], "done": ["Bed B-2 held"], "put_back": ["Van booked for Ravi"], "refused": ["Lift booked for 5 pm (office closed)"]}
```

Van log mein do baar aati hai, book hui aur cancel hui. Report mein wo ek baar aati hai, `put_back` ke neeche.

## Samasya samjho

- Log batata hai kya kya hua. Report batati hai abhi sach kya hai.
- Mana hua undo kuch nahi badalta.
- "No answer" na haan hai na nahi, aur imaandaar report yahi kehti hai.

> **Note:** `check` wali list sabse kaam ki hai. Wo chhoti hai, aur usme sirf wahi baatein hain jinke liye Meena ko phone uthana padega.

## Hal tak pahuncho

### Example 1: ek sofa aur use release karne ki do koshishein

Hold `ok` hai, isliye state `done` hai. Pehle undo ka jawab nahi aata: `check`. Doosra mana ho jaata hai. Shayad isliye mana hua ki pehla chal gaya tha, isliye state `check` hi rehti hai.

**Kyun ye example?** Yahi wo case hai jahan andaaza lagana aasaan hai aur dono andaaze galat ho sakte hain.

### Brute force

Har step ke liye poora log dobara padho aur uske undo ke results jama karo. Ye sahi hai, aur sirf bahut lambe logs par slow hai.

### Optimal

Log ek baar padho. `do` apne number ki state set karta hai, `ok` wala `undo` `put_back` set karta hai, bina jawab wala `check`, mana hua chhod diya jaata hai. Ant mein har vaakya apni state ki list mein jaata hai, steps ke kram mein.

## Code likho

Input padho, `morning_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) per case hai aur extra space O(e) hai.

Aam galti: Log ki har line ke liye report ki ek line banana. Wo lambi hoti hai, "booked" aur "cancelled" door door hote hain, aur log pehle par hi ruk jaate hain.

**Jo state bachi hai wo batao, wahan tak ki kahani nahi.**
