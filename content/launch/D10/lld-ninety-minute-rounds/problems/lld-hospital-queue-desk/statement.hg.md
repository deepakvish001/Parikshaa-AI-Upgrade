**`QueueDesk` class likho**, ek hospital ke liye jo patients ko token deta hai aur unhe department ke hisaab se bulata hai.

`Board` interface diya hua hai. Uska ek method `show(department, token)` bulaya gaya token deewar par dikhata hai. Program ke paas apna board hai aur wo use tumhare desk ko deta hai.

- `QueueDesk(board)` bina departments ke shuru hota hai.
- `addDepartment(name)`: true, ya false jab wo naam pehle se ho.
- `arrive(department, patient)`: patient intezaar shuru karta hai. Token `department-number` return hota hai. **Har department apne number khud ginta hai**, `1` se. Jawab `none` hai jab department pata na ho ya patient kisi bhi department mein pehle se wait kar raha ho.
- `emergency(patient)`: wait kar rahe patient ko emergency banata hai; token wahi rehta hai. False jab patient wait nahi kar raha ya pehle se emergency hai.
- `move(patient, department)`: patient purani queue chhodta hai aur doosre department ka agla token paata hai. Emergency, emergency hi rehta hai. `none` jab patient wait nahi kar raha, department pata nahi, ya patient wahin wait kar raha hai.
- `leave(patient)`: patient ghar jaata hai. False jab wait nahi kar raha.
- `callNext(department)`: queue ke pehle patient ko nikaalta hai, token board par **ek baar** dikhata hai aur return karta hai. Jab koi wait nahi kar raha ya department pata nahi, to kuch nahi dikhta aur jawab `none` hai.
- `waiting(department)`: tokens ki list, usi kram mein jisme wo bulaye jaayenge. Anjaan department ke liye khaali. Program padhne ke baad list ko khaali kar deta hai.

Emergency baaki sabse pehle bulaye jaate hain. Emergencies mein wo pehle jaata hai jo **is department mein pehle emergency bana**; jo move hokar aaya, wo move ke waqt se gina jaata hai. Baaki log department mein aane ke kram se jaate hain.

Mana hui call kuch nahi badalti aur koi number kharch nahi karti. Jo patient bulaya gaya ya ghar gaya, wo phir aa sakta hai aur naya token paata hai.

Python mein methods `add_department` aur `call_next` hain; baaki ke naam wahi hain.
