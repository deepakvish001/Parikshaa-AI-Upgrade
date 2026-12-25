A hostel floor has `r` rooms. Each room has handed the warden a list of hobbies written by its students. A list may be empty, and the same hobby may be written many times, in one room or in several.

**Write `static List<String> floorHobbies(List<List<String>> rooms)`.** Return every **different** hobby of the floor, in the order in which it **first appears** when you read room by room, left to right. If there is no hobby at all, return an empty list; the program then prints `NONE`.

The program prints the number of different hobbies, then your list. Try to do it with one stream that opens up the inner lists.
