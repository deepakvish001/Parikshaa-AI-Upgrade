2 aur programs tulna ke niyamon ko kaam par lagate hain.

**Hal kiya udaharan 3: Edges ko sort karna, aur Points ka set.** Weight, phir `u`, phir `v` se 4 edges aise nikalte hain: 0-2(2), 0-1(4), 1-2(4), 2-3(5); weight 4 wale 2 edges barabar hain, to `u` faisla karta hai. Phir lambda unhe sabse bhaari pehle sort karta hai, andar barabari ke niyam ke saath. `std::sort` **stable nahi** hai: us niyam ke bina C++ 0-1 aur 1-2 ko kisi bhi kram me rakh sakta hai, jabki Java ka object sort purana kram rakhta hai. Aakhir me 5 points `set<Point>` ya `TreeSet<Point>` me jaate hain; 2 dohraav hain, to 3 bachte hain, aur sabse chhota (0, 3) hai.

**Hal kiya udaharan 4: saade data se rank list.** 5 students: C++ ka `{"Ravi", 72}` se bhara `struct`, Java ka 1 line ka `record`. Marks oonche se neeche, aur barabar marks par naam se: Asha aur Dev dono ke 91 hain, to Asha pehle. Java ise `Comparator.comparingInt(Student::marks).reversed().thenComparing(Student::name)` se kehta hai.

`topMarks` `const vector<Student>&` leta hai. `&` ke bina har call saare students copy karti; 10^5 students aur 10^5 calls par ye 10^10 copies hain. Java reference bhejta hai, to kuch copy nahi hota.
