public class Main {
    static class Item {
        String name;
        long price;   // in rupees
        int qty;

        // Constructor: one line makes a complete item.
        Item(String name, long price, int qty) {
            this.name = name;
            this.price = price;
            this.qty = qty;
        }

        // A small method that belongs to the record.
        long cost() {
            return price * qty;
        }
    }

    public static void main(String[] args) {
        Item rice = new Item("rice", 60, 5);
        Item pen = new Item("pen", 10, 12);
        System.out.println(rice.name + " " + rice.cost());
        System.out.println(pen.name + " " + pen.cost());
    }
}
