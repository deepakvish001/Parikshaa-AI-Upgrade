Ganga Hostel ke notice board par warden, Meenakshi ma'am, har naya notice **sabse upar** pin karti hain. Saare purane notices ek jagah neeche khisak jaate hain. Students board ko upar se padhte hain.

Har notice ka ek number hai. Tumhe numbers usi kram me milte hain jisme unhone pin kiye. **Har board ke liye notice numbers board ke upar se neeche tak print karo.**

Har board ko ek singly linked list ki tarah rakho jiska head sabse upar wala notice hai. Ek function `pushFront(head, v)` likho (Python aur C me: `push_front`) jo value `v` ka naya node banaye, use current head ke aage jode, aur **naya head lautaye**. Phir list ko head se chalo aur values print karo.

Tum pointers ya references se asli nodes bana sakte ho, ya nodes ko arrays me rakh sakte ho (ek array pool): node `i` ki value `val[i]` hai aur agla node `nxt[i]`, aur node `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Naya board ek khaali list hai: uska head `0` (null) hai. Pehla `pushFront` is par bhi chalna chahiye: naya node null ko point karta hai aur head ban jaata hai.
