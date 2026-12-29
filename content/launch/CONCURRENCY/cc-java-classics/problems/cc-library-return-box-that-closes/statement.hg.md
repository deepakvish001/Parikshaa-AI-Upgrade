**Class `ReturnBox` likho**, zyada se zyada `cap` kitaabon ka box jo unhe aane ke order mein deta hai, aur jise readers aur librarians ke threads share karte hain. `java.util.concurrent` ki koi queue mat use karo.

- `ReturnBox(int cap)` ek khaali khula box banata hai.
- `boolean put(int book) throws InterruptedException` jab tak box full hai tab tak rukta hai. Box band ho (rukte hue bhi ho jaaye) to `false` deta hai aur kitaab store nahi hoti. Warna kitaab rakh kar `true` deta hai.
- `int take() throws InterruptedException` jab tak box khaali aur khula hai tab tak rukta hai. Sabse purani kitaab deta hai. Box band aur khaali ho to `-1` deta hai.
- `void close()` box band karta hai aur har rukne wale ko jagata hai. Andar padi kitaabein ab bhi li ja sakti hain.
- `int size()` box mein kitaabon ki ginti deta hai.

Rukne wala thread sach mein wait kare (busy loop nahi). Class ke aas paas ka program likha hua hai: har command ek naye thread par chalti hai, aur jo thread khatam hona chahiye wo na ho to `STUCK` print hota hai.
