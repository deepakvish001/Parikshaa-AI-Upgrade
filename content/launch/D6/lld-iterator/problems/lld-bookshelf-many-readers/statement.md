**Write the classes `Bookshelf` and `BookWalk`**, so that many readers can go along one shelf at the same time, each at its own place.

`Bookshelf()` starts empty:

- `add(title)`: puts a book at the right end of the shelf. A title may be there more than once; each is a book of its own.
- `walk()`: returns a new `BookWalk` that stands before the first book.

`BookWalk` is one reader's way along the shelf, from left to right:

- `hasNext()`: true when a book stands after this reader's place.
- `next()`: returns the title of that book and moves past it. When there is none it returns `none` and the reader stays where it is.
- `restart()`: puts this reader before the first book again.
- `fork()`: returns a new `BookWalk` that stands at the same place now. From then on the two move on their own.

**What one reader does never moves another one**, on the same shelf or on a different one.

A walk looks at the shelf itself, not at an old picture of it. Books that are added while a reader is on the way are found when the reader gets there. A reader that has already heard `none` can go on as soon as a book is added.

The program around your classes has several shelves and readers. For `pairs` it also walks one shelf with two readers inside each other. A shelf always lives longer than its walks.

In Python the first method is `has_next`; the other names stay.
