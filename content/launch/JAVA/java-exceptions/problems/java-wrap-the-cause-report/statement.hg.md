`k` offices se guzarti chitthi ko trace karne ke liye teen cheezein likho; har office `100` ko apne code se divide karta hai. Number na hone wala code, ya code `0`, chitthi rok deta hai.

- `DeliveryException`, checked exception. `new DeliveryException(office, cause)` mein office name message hai aur `cause` rakha jaata hai.
- `static void deliver(String[] offices, String[] codes, int i) throws DeliveryException`: office `i` par `100 / Integer.parseInt(codes[i])` karo, phir office `i + 1` ho to aage. Office `i` ke andar jo bhi bigde (uska kaam ya baad ka office), is method se office `i` ki **nayi** `DeliveryException` banke nikle, pakdi hui cheez uska cause.
- `static String report(Throwable e)`: causes mein neeche chalo. Saari `DeliveryException` ke messages ` > ` se jodo, phir ` : ` aur pehle non-`DeliveryException` cause ka simple class name.
