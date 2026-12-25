Ek mithai ki dukaan mein `n` trays hain, `1` se numbered. Tray `i` mein kuch pieces hain. Ek order mein kai lines hoti hain, har ek `(tray, qty)`. Dukaan **poora order pack karti hai ya kuch bhi nahi**.

Lines ek ek karke, diye gaye order mein chalti hain. Line aise check hoti hai, aur pehla fail hua check order rok deta hai:

1. Tray number `1` se `n` tak nahi hai: `NoTrayException(tray)` throw karo.
2. `qty` `0` ya usse kam hai: `BadQtyException(qty)` throw karo.
3. `qty` tray par abhi bache pieces se zyada hai: `SoldOutException(tray, missing)` throw karo, jahan `missing` hai `qty` minus wo pieces.

Jo line pass hoti hai wo turant apne pieces tray se le leti hai, isliye baad ki line ko chhoti ginti dikhti hai. Order rukne par uske liye hue saare pieces wapas jaate hain.

**Ye likho:**

- ek checked exception `OrderException extends Exception`, aur upar ki teeno exceptions uski subclasses;
- `static int book(int[] stock, int[][] order, int[] back) throws OrderException`: pack hue total pieces return karta hai. `stock[tray]` tray ki ginti hai. Order fail ho to `finally` block mein `stock` pehle jaisa karo aur wapas rakhe pieces ki ginti `back[0]` mein jodo;
- `static String place(int[] stock, int[][] order)`: `book` call karta hai aur ek line ka text return karta hai (Output dekho). `NoTrayException` aur `BadQtyException` ko **ek hi** `catch` mein handle karo.

`main` likha hua hai.
