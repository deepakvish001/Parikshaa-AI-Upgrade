Bahut se DSA tools ka kaam type chahe jo ho, ek jaisa hota hai. Numbers ka stack aur naamon ka stack bilkul ek hi tarah push aur pop karte hain. Sabse badi value dhoondhna `int`, `double` aur `string` sab ke liye chalta hai. Sorting ko bas 2 items ki tulna ka tareeka chahiye.

Madad ke bina tum `IntStack`, `StringStack` aur `EdgeStack` likhoge: ek hi code ki 3 copies, aur har bug 3 baar theek karna. **Templates** (C++) aur **generics** (Java) se code ek baar likhte ho, ek **type parameter** `T` ke saath, aur use karte waqt type bhar dete ho.

Tum inhe roz use karte ho: `vector<int>`, `map<string, int>`, `ArrayList<Integer>` aur `sort` sab templates ya generics hain. Ye chapter dikhata hai ki apne kaise likho, template ki lambi C++ error kaise padho, aur Java apne design ki kya keemat chukata hai: `int` banaam `Integer`, **boxing**, null jo crash karta hai, extra memory, aur ek bug jo bahut logon ko ek baar pakadta hai: `Integer a = 1000, b = 1000;` aur phir `a == b` **false** hai.
