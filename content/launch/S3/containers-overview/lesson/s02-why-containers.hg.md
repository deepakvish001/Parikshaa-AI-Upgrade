Container ek object hai jo doosri values rakhta hai aur un par operations ka ek chhota set deta hai: jodo, hatao, dhoondho, ek-ek karke chalo. Tum operations use karte ho; memory container sambhaalta hai.

Hamesha saada array kyun nahi?

- **Size pata nahi ho sakta.** Tum input khatam hone tak values padhte ho, ya search chalte-chalte list badhti hai. Saada array banate waqt hi fix ho jaata hai.
- **Shifting me galti aasaan hai.** Array ke beech me haath se insert karne ke liye ek loop chahiye jo items ko sahi disha me khiskaaye. Containers ye saalon se sahi kar rahe hain.
- **Kharch likha hua hai.** Har container har operation ke liye ek complexity ka vaada karta hai. Ek line likhne se pehle hi tum un vaadon se apna algorithm plan kar sakte ho.

Containers families me aate hain. Ye chapter **sequence containers** dekhta hai, jo items ko usi kram me rakhte hain jisme tumne daala: C++ me `vector`, `deque` aur `array`, Java me `ArrayList`, `ArrayDeque` aur saade arrays. Baaki families aage ke chapters me hain: hash sets aur maps (key se dhoondho, average O(1)), ordered sets aur maps (sorted, O(log n)), aur stacks, queues aur priority queues.

> **Note:** Container muft nahi hai. Java `ArrayList<Integer>` ka har element ek boxed object hai, jaisa pichhle chapter ne dikhaya. C++ me kharch kam hai, par `vector` badhte waqt phir bhi apne saare items copy karta hai. In chhupe kharchon ko jaanna achhe chunaav ka hissa hai.
