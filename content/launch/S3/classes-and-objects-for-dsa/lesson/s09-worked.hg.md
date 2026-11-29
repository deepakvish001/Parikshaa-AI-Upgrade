2 aur programs, har ek C++ aur Java me, tulna ke niyamon ko kaam par lagate hain.

**Hal kiya udaharan 3: Edges ko sort karna, aur Points ka set.** 4 edges C++ me `operator<` aur Java me `compareTo` se sort hote hain: pehle weight, phir `u`, phir `v`. Nateeja hai 0-2(2), 0-1(4), 1-2(4), 2-3(5). Weight 4 wale 2 edges barabar hain, to `u` faisla karta hai: 0, 1 se pehle aata hai.

Phir wahi list lambda se sabse bhaari pehle sort hoti hai. Uske andar barabari ka niyam dekho. `std::sort` **stable nahi** hai: barabar weights ke niyam ke bina C++ 0-1 aur 1-2 ko kisi bhi kram me rakh sakta hai, jabki Java ka object sort stable hai aur purana kram rakhta hai. Poora barabari niyam har jagah ek jaisa output deta hai.

Aakhir me 5 points `set<Point>` (C++) ya `TreeSet<Point>` (Java) me jaate hain. Unme se 2 dohraav hain, to sirf 3 bachte hain, aur pehla, x aur phir y se sabse chhota, (0, 3) hai.

**Hal kiya udaharan 4: saade data se rank list.** 5 students, har ek ka naam aur marks. C++ `{"Ravi", 72}` se bhara `struct` use karta hai; Java 1 line ka `record`. Kram hai marks oonche se neeche, aur barabar marks par naam A se Z: Asha aur Dev dono ke 91 hain, to Asha pehle aati hai. Java me `Comparator.comparingInt(Student::marks).reversed().thenComparing(Student::name)` wahi niyam 1 line me kehta hai.

C++ function `topMarks` `const vector<Student>&` leta hai. `&` ke bina har call saare 5 students ki copy banati, strings samet. 10^5 students aur 10^5 calls par ye 10^10 copied items hain. `const` function ko galti se list badalne se bhi rokta hai. Java ko `&` nahi chahiye: wo reference bhejta hai, to list kabhi copy nahi hoti.
