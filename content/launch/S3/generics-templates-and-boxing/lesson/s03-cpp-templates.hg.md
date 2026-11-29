Function ya class se theek pehle `template <typename T>` likho. (`template <class T>` ka matlab bhi wahi hai.)

**Ye kaam kaise karta hai.** Template ek nuskha hai, code nahi. Jab tum `largerOf(3, 8)` bulate ho, compiler dekhta hai ki `T = int` hai aur ek asli `int` version likh deta hai. Strings ke saath bulao, to wo dusra, string wala version likhta hai. Ise **instantiation** kehte hain. Ye sab compile time par hota hai, isliye template ka run time par koi kharch nahi: `vector<int>` saade 4-byte `int` values ek ke baad ek rakhta hai.

**Deduction.** Function ke liye compiler aksar arguments se `T` khud nikaal leta hai. `largerOf(3, 2.5)` compile nahi hota: `T` ek saath `int` aur `double` nahi ho sakta. Khud batao: `largerOf<double>(3, 2.5)`. Class ke liye types tum likhte ho: `Pair<string, int>`.

**STL templates hi hai.** `vector<T>`, `map<K, V>`, `set<T>`, `pair<A, B>` aur `priority_queue<T>` class templates hain. `sort`, `max` aur `swap` function templates hain. `set<T>` ko chahiye ki `T` me `<` ho, isiliye pichhle chapter me `operator<` likhne tak `set<Point>` fail hua tha.

**Template error padhna.** Bina `operator<` wala `Point` `set` me daalo aur g++ lagbhag 50 lines chhaapta hai, zyaadatar library files ke baare me. Sirf 2 padho:

1. **tumhari file ke naam** wali line jo `required from here` par khatam hoti hai: ye tumhari line dikhati hai, yahan `s.insert({1, 2});`;
2. **`error:`** wali pehli line: `no match for 'operator<' (operand types are 'const Point' and 'const Point')`.

To ilaaj hai `Point` ko `operator<` dena. Neeche ki `note: candidate` lines chhod do; wo bas wo sab ginati hain jo compiler ne aazmaaya.

**Hal kiya udaharan 1: generic function aur generic Pair.** `largerOf` `int`, `double` aur `string` sab ke liye chalta hai. `Pair<A, B>` koi bhi 2 types rakhta hai, aur `swapped()` ek `Pair<B, A>` lautata hai: ("Asha", 91) ban jaata hai (91, "Asha"). Java me yahi program `Integer` aur `Double` use karta hai, kyunki Java generics sirf object types lete hain, jaisa agla section samjhata hai.
