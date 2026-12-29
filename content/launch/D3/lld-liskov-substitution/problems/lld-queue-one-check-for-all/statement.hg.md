**`BoundedQueue` aur `NoRepeatQueue` ko theek karo, aur `QueueCheck` likho**, ek aisa check jo jhooth bolne wali kisi bhi print queue ko pakad le.

`JobQueue` interface diya hua hai, is vaade ke saath:

- `offer(job)`: true ka matlab job queue mein hai aur **bahar zaroor aayega**. False ka matlab wo liya nahi gaya aur kuch nahi badla. Queue false keh sakti hai.
- `take()`: jo job sabse zyada der se ruka hai use nikaal kar return karta hai, ya kuch na ho to khaali text `""`.
- `size()`: kitne jobs ruke hain.

`PlainQueue`, jo har job leti hai, di hui hai aur sahi hai. Tumhari classes:

- `BoundedQueue(limit)` job tabhi leti hai jab `limit` se kam jobs ruke hon.
- `NoRepeatQueue()` job tabhi leti hai jab usi naam ka koi job ruka na ho. Us job ke nikalne ke baad wo naam phir chalega.
- `QueueCheck()` mein `firstBroken(queue, jobs)` hai. Use ek khaali queue milti hai aur wo teen steps mein kaam karta hai. Jo pehli cheez galat mile wahin rukta hai aur uska shabd return karta hai:
  1. Jobs ko kram se offer karo. Har ek ke baad `size()` ab tak accept hue jobs ki ginti honi chahiye, warna `size`.
  2. Jitne jobs accept hue utni baar take karo. Accept hue jobs apne kram mein nikalne chahiye, warna `order`.
  3. Ek baar aur take karo: `""` milna chahiye, aur phir `size()` `0` hona chahiye, warna `empty`.

  Sab theek ho to `ok` return karta hai.

Tumhare hisse mein purana code hai. Uski dono queues job ko chupchaap gira deti hain aur phir bhi true return karti hain. Program apni queues bhi `QueueCheck` ko deta hai, aur unme se zyadatar kisi na kisi tarah galat hain.

Python mein method ka naam `first_broken` hai.
