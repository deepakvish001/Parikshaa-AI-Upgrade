Hum prices ke 1 `set` ko 10 operations me follow karte hain, har badlaav ke baad sorted contents aur har query ke baad jawab ke saath.

4 inserts 40, 25, 60 aur ek 2nd 25 laate hain, jise set nazarandaaz karta hai. x = 30 par ceil 40 dhoondhta hai aur floor 25, yaani 30 ke 2 padosi. 40 erase hone ke baad 30 ka ceil 60 ho jaata hai. x = 70 par floor 60 deta hai, aur ceil ko kuch nahi milta aur wo NONE chhapta hai.

2 cheezein dekho: insert kram jo bhi ho, contents sorted rehte hain, aur query kabhi set nahi badalti.
