Hostel gate par gate pass codes Strings mein rakhe jaate hain. Guard jaanna chahta hai ki do codes ek hi object hain, ek jaise text wale do objects hain, ya sach mein alag hain.

**`static String compare(String a, String b)` likho.** Inme se jo pehli baat sach ho use return karo:
- `SAME`: `a` aur `b` **ek hi object** hain
- `EQUAL`: do objects, bilkul ek jaisa text
- `CASE`: text sirf bade aur chhote letters mein alag hai
- `DIFF`: baaki sab

Tumhe call karne se pehle program `a` aur `b` ko chaar mein se ek tareeke se banata hai:
- `typed x y`: text `x` aur `y` wale do naye String objects
- `share x`: `b` wahi reference hai jo `a`
- `copy x`: `b` hai `new String(a)`
- `pool x y`: dono `intern()` se guzarte hain, isliye ek jaise text String pool ka ek hi object ban jaate hain
