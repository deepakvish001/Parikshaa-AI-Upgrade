`book` aur `place` likho taaki mithai dukaan **poora order ya kuch nahi** pack kare. `n` trays `1` se numbered; order mein `(tray, qty)` lines, order se chalti hain. Pehla fail hua check order rok deta hai:
1. tray `1` se `n` mein nahi: `NoTrayException(tray)` throw.
2. `qty` `0` ya kam: `BadQtyException(qty)` throw.
3. `qty` tray par abhi ke pieces se zyada: `SoldOutException(tray, missing)` throw, `missing` = `qty` minus wo pieces.

Pass hui line apne pieces turant le leti hai. Order rukne par liye saare pieces wapas.

- Checked `OrderException extends Exception`, upar ke teen exceptions iske subclasses.
- `static int book(int[] stock, int[][] order, int[] back) throws OrderException`: kul packed lautaao. `stock[tray]` tray ki ginti. Fail par `finally` block mein `stock` wapas lagao aur lautaaye pieces `back[0]` mein jodo.
- `static String place(int[] stock, int[][] order)`: `book` call karke ek line do (Output dekho). `NoTrayException` aur `BadQtyException` **ek** `catch` mein.

`main` likha hua hai.
