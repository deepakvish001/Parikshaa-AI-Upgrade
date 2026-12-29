Meena ke paas `money` rupaye aur `n` clients hain. **Wo sabse kam orders batao jinke baad uska paisa kam se kam `target` ho jaaye.**

- Client `i` tabhi order deta hai jab us waqt Meena ke paas **kam se kam** `need[i]` rupaye hon (saaman ke liye; ye paisa wapas mil jaata hai).
- Client `i` ke pehle order se `pay[i]` profit hota hai.
- **Wahi client baar baar order de sakta hai**, par har naya order us client ke pichhle profit ka aadha deta hai, neeche round karke.
- Jis client ka agla profit 0 ho uska koi matlab nahi. `need[i]` wahi rehta hai.
- Wo ek baar me ek order karti hai, kisi bhi kram me, aur har profit uske paise me jud jaata hai.

Agar wo `target` tak kabhi nahi pahunch sakti, to jawab `-1` hai. Agar paisa pehle se kaafi hai, to jawab `0` hai.

Function `fewestOrders(money, target, need, pay)` likho (Python aur C me: `fewest_orders`) jo ye ginti lautaye.
