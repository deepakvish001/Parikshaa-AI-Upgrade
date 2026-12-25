Ek bus depot me ek hi washing bay hai. Uska timetable `n` booked slots ki list hai. Slot `[a, b]` bay ko minute `a` se minute `b` tak busy rakhta hai, dono minute shamil. Slots pehle se baad ke kram me likhe hain, aur koi do slots ek bhi minute share nahi karte.

Ab manager ek aur booking `[s, e]` jodta hai. Jo slots isse kam se kam ek minute share karte hain, seedhe ya merged block ke through, wo sab iske saath milkar ek hi slot ban jaate hain. Merged slot unme sabse pehle start se shuru hota hai aur sabse baad wale end par khatam hota hai. Sirf end wala minute share karna bhi ginta hai: `[2, 5]` aur `[5, 9]` milkar `[2, 9]` bante hain. Lekin `[2, 5]` aur `[6, 9]` alag rehte hain.

**Naya timetable lautao, pehle se baad ke kram me.**

Function `addBooking(slots, s, e)` likho (Python me: `add_booking`). C me starts aur ends do arrays me aate hain; naya timetable do output arrays me likho aur uski length return karo.
