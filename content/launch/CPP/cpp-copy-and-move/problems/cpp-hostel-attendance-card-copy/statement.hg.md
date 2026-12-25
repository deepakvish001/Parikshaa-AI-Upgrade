Hostel har student ka ek `MealCard` rakhta hai. Card mein `n` slots hain, aur har slot mein plates ki ginti hai. Card inhe `new[]` se bane array mein rakhta hai, aur `edits` mein ginta hai ki slot kitni baar likha gaya.

Warden kabhi kabhi card ki **copy** banata hai. Copy same slots aur same `edits` se shuru hoti hai, par uske baad **ek card par likhne se doosra nahi badalna chahiye**.

**Copy constructor `MealCard(const MealCard& other)` likho.** Baaki class, destructor ke saath, likhi hui hai.
